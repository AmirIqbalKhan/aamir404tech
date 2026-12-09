import { PerspectiveCamera } from "three";

// Frame the upper hemisphere so the horizon is visible on wide and tall screens.
export function createCamera(radius) {
  const camera = new PerspectiveCamera(38, 1, 0.1, 100);
  const distance = radius * 3.3;
  camera.position.z = distance;
  camera.updateMatrixWorld();
  function resize(width, height, arrival = 1) {
    const targetRadius = Math.max(width * 0.77, height * 0.91);
    const startRadius = Math.min(width, height) * 0.31;
    const screenRadius = startRadius + (targetRadius - startRadius) * arrival;
    const focalLength = screenRadius * Math.sqrt(distance ** 2 - radius ** 2) / radius;
    camera.fov = 2 * Math.atan(height / (2 * focalLength)) * 180 / Math.PI;
    camera.aspect = width / height;
    camera.setViewOffset(width, height, 0, (height * 0.49 - targetRadius) * arrival, width, height);
    camera.updateProjectionMatrix();
  }
  return { camera, resize };
}
