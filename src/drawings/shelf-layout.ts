// Where each thing sits on its shelf, the same for the drawing and the live one.
import { createSvgPen, type Drawing, drawSvg, type Pen } from "@davideimola/brand/objects";
import * as THREE from "three";
import { THINGS, type ThingName } from "./things";

export const COLS = 3;
export const SLOT = 118;
export const ROW = 142;
export const FOOT = 34; // under each shelf, for the name
export const TILT = 0.2;
export const LINE = 2; // the ink line, in the shelf's own units

export function placeThing(pen: Pen, name: ThingName, i: number, rows: number) {
  const { build, yaw } = THINGS[name];
  const seat = new THREE.Group();
  seat.position.set(
    ((i % COLS) + 0.5) * SLOT - (COLS * SLOT) / 2,
    (rows * ROW) / 2 - (Math.floor(i / COLS) + 1) * ROW + FOOT + 6,
    0
  );
  seat.rotation.x = TILT;
  const turn = new THREE.Group();
  turn.rotation.y = yaw;
  seat.add(turn);
  build(pen, turn);
  return { seat, turn, yaw };
}

export function drawShelf(names: ThingName[]): Drawing[] {
  const rows = Math.ceil(names.length / COLS);
  return names.map((name, i) =>
    drawSvg(placeThing(createSvgPen(), name, i, rows).seat, {
      x: (COLS * SLOT) / 2,
      y: (rows * ROW) / 2,
    })
  );
}
