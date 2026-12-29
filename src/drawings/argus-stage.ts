// The Argus cover once it can see you: the same scene, in the same place on the
// page as its SVG. Loaded on its own, after the drawing is done.
import { createSvgPen, fitCover } from "@davideimola/brand/objects";
import { createPen, createStage } from "@davideimola/brand/objects/live";
import { clamp01, damp, easeInOut } from "../lib/easing";
import { peacock } from "./covers";

const SHAKE = 1100;
// With `progress`: how folded and how close it starts, on the one red eye.
const FOLDED = 0.03;
const CLOSE = 2.6;

/**
 * Null without WebGL. `onReady` comes with the first frame on screen. With
 * `progress` (0 to 1) the fan opens as far as it says, from a close look at the
 * red eye to the five of them; without, it folds and opens once, on waking.
 */
export function startArgus(
  el: HTMLElement,
  onReady: () => void,
  progress?: () => number
): (() => void) | null {
  const fit = fitCover(peacock(createSvgPen()).scene);
  const scale = fit.scale;
  // The page counts down from the top, the scene up from the ground.
  const mid = { x: fit.mid.x, y: -fit.mid.y };
  const pen = createPen(10 / scale);
  const { scene, turn, feathers } = peacock(pen);
  scene.position.set(-mid.x, -mid.y, 0);
  const w = 1600 / scale;
  let ready = 0;
  let pointer: { x: number; y: number } | null = null;
  let [yaw, pitch] = [0, 0];
  // Already on screen, the drawing it replaces is open: fold from there, not in a jump.
  let open = !progress || el.getBoundingClientRect().top < innerHeight ? 1 : progress();
  const eyes = feathers.map((f) => ({ ...f, home: f.pupil.position.clone(), x: 0, y: 0 }));

  const redEye = feathers[feathers.length - 1].pupil.position.y;

  const stage = createStage(
    el,
    { w, h: 900 / scale },
    (dt, now) => {
      let zoom = 1;
      let lookAt = 0;
      const toOpen = progress?.() ?? 1;
      open = damp(open, toOpen, 10, dt);
      if (stage && progress) {
        const far = easeInOut(open);
        zoom = CLOSE + (1 - CLOSE) * far;
        lookAt = (redEye - mid.y) * (1 - far);
        stage.camera.zoom = zoom;
        stage.camera.position.y = lookAt;
        stage.camera.updateProjectionMatrix();
      }
      pen.setScale(w / el.clientWidth);
      if (!ready) {
        ready = now;
        requestAnimationFrame(onReady);
      }
      const k = 1 - Math.exp(-dt * 9);
      // Once, on waking: the fan folds and opens again.
      const t = progress ? 1 : clamp01((now - ready - 150) / SHAKE);
      const spread = progress
        ? FOLDED + (1 - FOLDED) * easeInOut(open)
        : 1 - 0.8 * Math.sin(Math.PI * easeInOut(t));
      let moving = t < 1 || Math.abs(toOpen - open) > 0.001;
      const box = el.getBoundingClientRect();
      // Where the pointer is, in the drawing's own units.
      const px = pointer ? ((pointer.x - box.left) / box.width - 0.5) * (w / zoom) + mid.x : 0;
      const py = pointer
        ? (0.5 - (pointer.y - box.top) / box.height) * (900 / scale / zoom) + mid.y + lookAt
        : 0;
      const toYaw = pointer ? Math.max(-1, Math.min(1, (px - mid.x) / w)) * 0.5 : 0;
      const toPitch = pointer ? Math.max(-1, Math.min(1, (mid.y - py) / w)) * 0.35 : 0;
      yaw += (toYaw - yaw) * k;
      pitch += (toPitch - pitch) * k;
      turn.rotation.set(pitch, yaw, 0);
      if (Math.abs(toYaw - yaw) + Math.abs(toPitch - pitch) > 0.001) moving = true;
      for (const e of eyes) {
        const a = e.angle * spread;
        e.fan.rotation.z = a;
        // The eye sits at `home.y` up a feather that leans by `a`.
        const dx = px + Math.sin(a) * e.home.y;
        const dy = py - Math.cos(a) * e.home.y;
        const d = Math.hypot(dx, dy) || 1;
        const pull = pointer ? Math.min(1, d / 40) / d : 0;
        const tx = (dx * Math.cos(a) + dy * Math.sin(a)) * pull * 5;
        const ty = (dy * Math.cos(a) - dx * Math.sin(a)) * pull * 7;
        e.x += (tx - e.x) * k * 1.4;
        e.y += (ty - e.y) * k * 1.4;
        e.pupil.position.set(e.home.x + e.x, e.home.y + e.y, e.home.z);
        if (Math.abs(tx - e.x) + Math.abs(ty - e.y) > 0.05) moving = true;
      }
      return moving;
    },
    (c) => pen.colour(c)
  );
  if (!stage) return null;
  stage.scene.add(scene);

  const look = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    stage.wake();
  };
  const rest = () => {
    pointer = null;
    stage.wake();
  };
  const page = document.documentElement;
  if (progress) window.addEventListener("scroll", stage.wake, { passive: true });
  window.addEventListener("pointermove", look, { passive: true });
  window.addEventListener("pointerdown", look, { passive: true });
  page.addEventListener("pointerleave", rest);
  return () => {
    window.removeEventListener("scroll", stage.wake);
    window.removeEventListener("pointermove", look);
    window.removeEventListener("pointerdown", look);
    page.removeEventListener("pointerleave", rest);
    stage.dispose();
  };
}
