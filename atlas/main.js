import { advance, motionPreference, projects, rotate, state } from "./state.js";
import { createUI } from "./ui.js";

const stage = document.querySelector(".atlas-stage");
const host = stage.querySelector(".atlas-viewport");
const ui = createUI(stage);
const pause = stage.querySelector("[data-pause]");
const readout = stage.querySelector("[data-coordinates]");
const help = stage.querySelector("#atlas-help");

async function start() {
  const { createWorld } = await import("./world.js");
  let available = true;
  let scheduled = 0;
  const world = await createWorld(host, () => {
    available = false;
    cancelAnimationFrame(scheduled);
    stage.classList.remove("is-live");
    stage.querySelector(".atlas-tip").hidden = true;
    pause.hidden = true;
    help.textContent = "Explore projects with the index";
  });
  if (!world) return;
  stage.classList.add("is-live");
  help.textContent = matchMedia("(pointer: coarse)").matches ? "Swipe sideways to rotate · Tap to open" : "Drag to rotate · Click to open";
  host.setAttribute("aria-label", "Interactive project globe. Use arrow keys to browse projects and Enter to open.");
  pause.hidden = false;
  let visible = true, previous = 0, lastLabel = "", pointer, tappedProject = null;
  function syncPause() {
    pause.setAttribute("aria-pressed", String(!state.running));
    pause.setAttribute("aria-label", state.running ? "Pause globe rotation" : "Resume globe rotation");
    pause.firstElementChild.textContent = state.running ? "Ⅱ" : "▷";
  }
  function frame(time) {
    scheduled = 0;
    if (!visible || document.hidden || !available || state.panel) { previous = 0; return; }
    const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 1 / 60;
    previous = time;
    advance(dt);
    const arriving = world.draw();
    const yaw = ((state.yaw * 180 / Math.PI + 180) % 360 + 360) % 360 - 180;
    const coordinate = Math.abs(yaw).toFixed(1) + "° " + (yaw < 0 ? "W" : "E") + "  /  " +
      Math.abs(state.pitch * 180 / Math.PI).toFixed(1) + "° " + (state.pitch < 0 ? "N" : "S");
    if (coordinate !== lastLabel) { readout.textContent = coordinate; lastLabel = coordinate; }
    const settling = Math.abs(state.targetYaw - state.yaw) + Math.abs(state.targetPitch - state.pitch) +
      Math.abs(state.velocityX) + Math.abs(state.velocityY) > 0.001;
    if (arriving || settling || (state.running && state.hover === null)) requestFrame();
  }
  function requestFrame() {
    if (!scheduled && visible && !document.hidden && available && !state.panel) scheduled = requestAnimationFrame(frame);
  }
  syncPause();
  pause.addEventListener("click", () => { state.running = !state.running; syncPause(); requestFrame(); });
  motionPreference.addEventListener("change", () => {
    state.running = !motionPreference.matches;
    state.velocityX = state.velocityY = 0;
    syncPause(); requestFrame();
  });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; requestFrame(); }).observe(host);
  document.addEventListener("visibilitychange", requestFrame);
  window.addEventListener("pageshow", requestFrame);
  window.addEventListener("popstate", requestFrame);
  window.addEventListener("hashchange", requestFrame);
  document.querySelector(".atlas-sheet").addEventListener("close", requestFrame);

  function hover(mesh, event) {
    world.highlight(mesh);
    ui.hover(mesh, event);
    requestFrame();
  }
  host.addEventListener("pointerdown", (e) => {
    if (!available || pointer || e.button !== 0 || !e.isPrimary) return;
    tappedProject = null;
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, time: e.timeStamp, moved: false };
    state.dragging = true;
    state.velocityX = state.velocityY = 0;
    host.setPointerCapture(e.pointerId);
    hover(null, e);
    host.classList.add("dragging");
  });
  host.addEventListener("pointermove", (e) => {
    if (!available) return;
    if (!pointer) {
      if (e.pointerType !== "touch") hover(world.pick(e.clientX, e.clientY), e);
      return;
    }
    if (pointer.id !== e.pointerId) return;
    const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
    pointer.moved ||= Math.hypot(e.clientX - pointer.startX, e.clientY - pointer.startY) > 5;
    if (pointer.moved) {
      const factor = 2.3 / Math.max(host.clientWidth, 520);
      rotate(dx * factor, dy * factor);
      const dt = Math.max(16, e.timeStamp - pointer.time) / 1000;
      if (!motionPreference.matches) {
        state.velocityX = Math.max(-1.9, Math.min(1.9, dx * factor / dt));
        state.velocityY = Math.max(-1.9, Math.min(1.9, dy * factor / dt));
      }
    }
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.time = e.timeStamp;
    requestFrame();
  });
  function release(e) {
    if (pointer?.id !== e.pointerId) return;
    const tap = !pointer.moved && e.type === "pointerup";
    if (e.timeStamp - pointer.time > 90 || e.type !== "pointerup") state.velocityX = state.velocityY = 0;
    pointer = null;
    state.dragging = false;
    host.classList.remove("dragging");
    if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
    if (tap) {
      const tile = world.pick(e.clientX, e.clientY);
      tappedProject = tile?.userData.index ?? null;
    }
    requestFrame();
  }
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) host.addEventListener(event, release);
  // Open on click so a touch's synthesized click lands on the globe, before the dialog exists.
  host.addEventListener("click", () => {
    if (tappedProject === null) return;
    ui.openProject(tappedProject);
    tappedProject = null;
  });
  host.addEventListener("pointerleave", (e) => { if (!pointer) hover(null, e); });
  host.addEventListener("wheel", (e) => {
    if (!available || e.ctrlKey) return;
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
    if (horizontal) e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? host.clientHeight : 1;
    const delta = horizontal ? e.deltaX || e.deltaY : e.deltaY * 0.35;
    rotate(delta * unit * 0.00135, 0);
    hover(null, e);
  }, { passive: false });
  host.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); ui.openProject(state.selected); return; }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
    ui.select((state.selected + (forward ? 1 : -1) + projects.length) % projects.length);
    world.focusProject(state.selected);
    requestFrame();
  });
  requestFrame();
}
start().catch(() => {
  stage.classList.remove("is-live");
  pause.hidden = true;
});
