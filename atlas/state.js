import projects from "./projects.json";

export { projects };
export const radians = Math.PI / 180;
export const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
export const state = {
  yaw: -0.08, pitch: -0.43, targetYaw: -0.08, targetPitch: -0.43,
  running: !motionPreference.matches, dragging: false, panel: false,
  selected: 0, hover: null, velocityX: 0, velocityY: 0,
};

export function rotate(yaw, pitch) {
  state.targetYaw += yaw;
  state.targetPitch = Math.max(-1.08, Math.min(1.08, state.targetPitch + pitch));
}

export function advance(dt) {
  if (state.panel) return;
  if (!state.dragging) {
    if (state.running && state.hover === null) rotate(dt * 0.024, 0);
    rotate(state.velocityX * dt, state.velocityY * dt);
    const friction = Math.exp(-6 * dt);
    state.velocityX *= friction;
    state.velocityY *= friction;
  }
  const mix = motionPreference.matches ? 1 : 1 - Math.exp(-15 * dt);
  state.yaw += (state.targetYaw - state.yaw) * mix;
  state.pitch += (state.targetPitch - state.pitch) * mix;
}
