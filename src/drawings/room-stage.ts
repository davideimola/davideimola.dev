// The room of /sharing, live: the same scene in the same place as its SVG, turned
// from the speaker's side of the lectern to behind the last row of chairs.
import { createPen, createStage } from "@davideimola/brand/objects/live";
import { damp, easeInOut } from "../lib/easing";
import { buildRoom, ROOM } from "./room";

// Not quite half a turn: a little off the axis the rows keep their depth.
const TURN = Math.PI - 0.42;
const LINE = 2.2;

/** Null without WebGL. `progress` is 0 at the lectern and 1 behind the chairs. */
export function startRoom(
  el: HTMLElement,
  chairs: number,
  onReady: () => void,
  progress: () => number
): (() => void) | null {
  const pen = createPen(LINE);
  const { scene, turn, middle } = buildRoom(pen, chairs);
  // drawRoom puts the scene's origin 10 up from the foot of the picture.
  scene.position.y = 10 - ROOM.height / 2;
  let at = 0;
  let ready = false;

  const stage = createStage(
    el,
    { w: ROOM.width, h: ROOM.height },
    (dt) => {
      const to = progress();
      at = damp(at, to, 9, dt);
      const yaw = easeInOut(at) * TURN;
      // Around the middle of the room, not around the lectern.
      turn.rotation.y = yaw;
      turn.position.set(-Math.sin(yaw) * middle, 0, middle - Math.cos(yaw) * middle);
      if (stage) {
        // Seen from the side the room is longer than it is wide: stand back.
        stage.camera.zoom = 1 - 0.16 * Math.sin(yaw);
        stage.camera.updateProjectionMatrix();
      }
      pen.setScale(ROOM.width / el.clientWidth);
      if (!ready) {
        ready = true;
        requestAnimationFrame(onReady);
      }
      return Math.abs(to - at) > 0.0005;
    },
    (c) => pen.colour(c),
    0.12
  );
  if (!stage) return null;
  stage.scene.add(scene);
  window.addEventListener("scroll", stage.wake, { passive: true });
  return () => {
    window.removeEventListener("scroll", stage.wake);
    stage.dispose();
  };
}
