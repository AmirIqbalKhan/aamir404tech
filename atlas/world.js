import {
  AmbientLight, BufferGeometry, CanvasTexture, DirectionalLight, Float32BufferAttribute,
  Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  Raycaster, Scene, SphereGeometry, SRGBColorSpace, Vector2, WebGLRenderer,
} from "three";
import { makeArtwork } from "./artwork.js";
import { createCamera } from "./cameras.js";
import { motionPreference, projects, radians, state } from "./state.js";

const radius = 10;
function position(lon, lat, r) {
  const latitude = lat * radians;
  const longitude = lon * radians;
  return [r * Math.cos(latitude) * Math.sin(longitude), r * Math.sin(latitude), r * Math.cos(latitude) * Math.cos(longitude)];
}

function graticule() {
  const points = [];
  function segment(lon, lat, endLon, endLat) {
    points.push(...position(lon, lat, radius + 0.012), ...position(endLon, endLat, radius + 0.012));
  }
  for (let lon = 0; lon < 360; lon += 4) {
    for (let lat = -90; lat < 90; lat += 2) segment(lon, lat, lon, lat + 2);
  }
  for (let lat = -88; lat < 90; lat += 4) {
    for (let lon = 0; lon < 360; lon += 2) segment(lon, lat, lon + 2, lat);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(points, 3));
  return new LineSegments(geometry, new LineBasicMaterial({ color: 0x605b55, transparent: true, opacity: 0.6 }));
}

// Each print follows the surface instead of facing the camera like a billboard.
function printGeometry(lon, lat) {
  const vertices = [], uvs = [], indices = [];
  const columns = 10, rows = 6;
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= columns; x++) {
      const u = x / columns, v = y / rows;
      vertices.push(...position(lon + (u - 0.5) * 15.85, lat + (v - 0.5) * 7.82, radius + 0.029));
      uvs.push(u, v);
      if (x < columns && y < rows) {
        const a = y * (columns + 1) + x;
        indices.push(a, a + 1, a + columns + 1, a + 1, a + columns + 2, a + columns + 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  return geometry;
}

export async function createWorld(host, onLoss) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return null;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
  const scene = new Scene();
  const globe = new Group();
  // Vertical drag tilts the axis; longitude rotates the printed surface inside it.
  const surface = new Group();
  globe.add(surface);
  scene.add(globe);
  const body = new Mesh(new SphereGeometry(radius, 144, 90), new MeshStandardMaterial({
    color: 0x242120, roughness: 0.94, metalness: 0.06,
  }));
  surface.add(body, graticule());
  scene.add(new AmbientLight(0xfff6e8, 1.23));
  const light = new DirectionalLight(0xffede1, 1.3);
  light.position.set(-6, 10, 14);
  scene.add(light);

  const materials = await Promise.all(projects.map(async (p, i) => {
    const texture = new CanvasTexture(await makeArtwork(p, i));
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    return new MeshBasicMaterial({ map: texture });
  }));
  const tiles = [];
  for (let row = -6; row <= 6; row++) {
    for (let column = -7; column <= 7; column++) {
      const index = ((column + row * 5) % projects.length + projects.length) % projects.length;
      const lon = column * 24 + (Math.abs(row) % 2) * 8;
      const lat = row * 12 + 4;
      const mesh = new Mesh(printGeometry(lon, lat), materials[index]);
      mesh.userData = { index, lon, lat };
      tiles.push(mesh);
      surface.add(mesh);
    }
  }
  const { camera, resize } = createCamera(radius);
  const ray = new Raycaster();
  const pointer = new Vector2();
  const hoverMaterial = new MeshBasicMaterial();
  const startTime = performance.now();
  let width = 0, height = 0, arrival = 0;
  let highlighted;
  function draw() {
    if (!width || !height) return;
    if (arrival < 1) {
      const t = motionPreference.matches || !state.running || state.dragging ? 1 : Math.min(1, (performance.now() - startTime) / 1300);
      arrival = 1 - (1 - t) ** 3;
      resize(width, height, arrival);
    }
    globe.rotation.x = state.pitch;
    surface.rotation.y = state.yaw;
    renderer.render(scene, camera);
    return arrival < 1;
  }
  const observer = new ResizeObserver(() => {
    ({ width, height } = host.getBoundingClientRect());
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    resize(width, height);
    draw();
  });
  host.append(canvas);
  observer.observe(host);
  canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); observer.disconnect(); onLoss(); });
  return {
    draw,
    focusProject(index) {
      const tile = tiles.find((mesh) => mesh.userData.index === index && mesh.userData.lat === 4);
      if (!tile) return;
      const desired = -tile.userData.lon * radians;
      const delta = desired - state.targetYaw;
      state.targetYaw += Math.atan2(Math.sin(delta), Math.cos(delta));
      state.targetPitch = -0.43;
      state.velocityX = state.velocityY = 0;
    },
    pick(x, y) {
      const rect = host.getBoundingClientRect();
      pointer.set(2 * (x - rect.left) / rect.width - 1, 1 - 2 * (y - rect.top) / rect.height);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(tiles, false)[0];
      return visibleHit(hit);
    },
    highlight(mesh) {
      if (highlighted === mesh) return;
      if (highlighted) highlighted.material = materials[highlighted.userData.index];
      highlighted = mesh;
      if (mesh) {
        hoverMaterial.map = mesh.material.map;
        hoverMaterial.color.setRGB(1.18, 1.12, 1.05);
        mesh.material = hoverMaterial;
      }
    },
  };
  function visibleHit(hit) {
    if (!hit) return null;
    return hit.point.dot(camera.position) > radius * radius ? hit.object : null;
  }
}
