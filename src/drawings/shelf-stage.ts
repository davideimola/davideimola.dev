// The shelf once it can be touched. Loaded on its own, after the drawing, so
// three.js never holds the page up. Nothing runs while nothing moves.
import { createPen, createStage } from "@davideimola/brand/objects/live";
import { easeInOut } from "../lib/easing";
import { COLS, LINE, placeThing, ROW, SLOT, TILT } from "./shelf-layout";
import type { ThingName } from "./things";

export interface ShelfStage {
  hover: (i: number | null) => void;
  spin: (i: number) => void;
  /** The one in your hand is the red one. */
  pick: (i: number | null) => void;
  drag: (i: number, dx: number, dy: number) => void;
  drop: () => void;
  dispose: () => void;
}

const TURN = 0.8;

/** Null without WebGL. `onReady` comes with the first frame on screen. */
export function startShelf(
  el: HTMLElement,
  names: ThingName[],
  onReady: () => void
): ShelfStage | null {
  const rows = Math.ceil(names.length / COLS);
  const w = COLS * SLOT;
  const pen = createPen(LINE);
  let hovered: number | null = null;
  let held: number | null = null;
  let ready = false;
  const things = names.map((name, i) => ({
    ...placeThing(pen, name, i, rows),
    lift: 0,
    dragX: 0,
    dragY: 0,
    spun: 0,
  }));

  const stage = createStage(
    el,
    { w, h: rows * ROW },
    (dt) => {
      pen.setScale(w / el.clientWidth);
      let more = false;
      const k = stage?.reduced ? 1 : 1 - Math.exp(-dt * 14);
      things.forEach((t, i) => {
        const up = !stage?.reduced && (hovered === i || held === i || t.spun > 0) ? 9 : 0;
        t.lift += (up - t.lift) * k;
        if (held !== i) {
          t.dragX -= t.dragX * k * 0.5;
          t.dragY -= t.dragY * k * 0.5;
        }
        t.spun = Math.max(0, t.spun - dt / TURN);
        t.turn.position.y = t.lift;
        t.turn.rotation.y = t.yaw + t.dragY + easeInOut(1 - t.spun) * Math.PI * 2;
        t.seat.rotation.x = TILT + t.dragX;
        if (
          t.spun > 0 ||
          Math.abs(up - t.lift) > 0.05 ||
          (held !== i && Math.abs(t.dragX) + Math.abs(t.dragY) > 0.002)
        )
          more = true;
      });
      if (!ready) {
        ready = true;
        requestAnimationFrame(onReady);
      }
      return more;
    },
    (c) => pen.colour(c),
    0.04
  );
  if (!stage) return null;
  for (const t of things) stage.scene.add(t.seat);

  return {
    hover(i) {
      hovered = i;
      stage.wake();
    },
    spin(i) {
      things[i].dragY = 0;
      if (!stage.reduced) things[i].spun = 1;
      stage.wake();
    },
    pick(i) {
      things.forEach((t, j) => {
        pen.tint(t.turn, i === j);
      });
      stage.wake();
    },
    drag(i, dx, dy) {
      held = i;
      things[i].dragY += dx * 0.014;
      things[i].dragX = Math.max(-0.5, Math.min(0.7, things[i].dragX + dy * 0.008));
      stage.wake();
    },
    drop() {
      // Home the short way round, however far it was turned.
      if (held !== null) {
        const full = Math.PI * 2;
        things[held].dragY -= Math.round(things[held].dragY / full) * full;
      }
      held = null;
      stage.wake();
    },
    dispose: stage.dispose,
  };
}
