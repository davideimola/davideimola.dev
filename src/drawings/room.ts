// The room as a speaker sees it: the lectern in front, an empty chair for every
// talk given. Drawn on the server for the header of /sharing.
import { createSvgPen, type Drawing, drawSvg, type P3, type Pen } from "@davideimola/brand/objects";
import * as THREE from "three";
import { box, put, ROUND, rod, stage, tube } from "./shapes";

export const ROOM = { width: 440, height: 322 };

const SEAT = 84; // from one chair to the next
const ROW = 104;

/** Chairs in staggered rows, so one is seen between the two before it. */
export function seats(n: number): [number, number][] {
  const cols = Math.max(4, Math.ceil(Math.sqrt(n * 1.5)));
  const places: [number, number][] = [];
  for (let row = 0; places.length < n; row++) {
    const full = row % 2 ? cols - 1 : cols;
    const inRow = Math.min(full, n - places.length);
    // The last row fills from the middle, half a seat off when it has to be to stay staggered.
    const start = Math.floor((full - inRow) / 2) - (full - 1) / 2;
    for (let i = 0; i < inRow; i++) places.push([(start + i) * SEAT, -row * ROW]);
  }
  return places;
}

/** `middle` is how deep into the scene the middle of the room is. */
export function buildRoom(pen: Pen, chairs: number) {
  const { scene, turn } = stage(0.62, 0);
  const places = seats(chairs);
  // The room keeps its size on the page: more chairs, smaller chairs.
  const width = Math.max(...places.map(([x]) => Math.abs(x))) * 2 + SEAT;
  const depth = -Math.min(...places.map(([, z]) => z)) + ROW;
  const room = put(turn, [0, 0, -150]);
  const scale = Math.min(1.3, 432 / width, 372 / depth);
  room.scale.setScalar(scale);

  for (const [x, z] of places) {
    // Each one looks at the speaker.
    const chair = put(room, [x, 0, z], [0, (-x * scale) / 420, 0]);
    for (const side of [-1, 1]) {
      pen.solid(chair, rod(1.6, 26, side * 18, 0, 15), ROUND);
      pen.solid(chair, rod(1.6, 26, side * 18, 0, -15), ROUND);
      pen.solid(chair, rod(1.6, 15.5, side * 14, 30, -16), ROUND);
    }
    pen.solid(chair, box(44, 4, 38, 0, 28, 0));
    pen.solid(chair, box(44, 20, 3.5, 0, 56, -16));
  }

  // The lectern from the speaker's side: a laptop open on it, the microphone.
  const lectern = put(turn, [0, 0, 0]);
  pen.solid(lectern, box(96, 70, 34, 0, 35, 0));
  pen.solid(lectern, box(132, 7, 62, 0, 73, 0));
  const laptop = put(lectern, [-14, 77, 6]);
  pen.solid(laptop, box(66, 3, 40, 0, 1.5, 4));
  const lid = put(laptop, [0, 3, -16], [-0.3, 0, 0]);
  pen.solid(lid, box(66, 44, 3, 0, 22, 0));
  for (const [y, from, to] of [
    [33, -24, 4],
    [23, -24, 20],
    [13, -24, 12],
  ])
    pen.stroke(lid, [
      [from, y, 2],
      [to, y, 2],
    ]);
  const neck: P3[] = [
    [52, 76, -18],
    [53, 104, -18],
    [48, 126, -10],
    [40, 134, 2],
  ];
  pen.solid(lectern, tube(neck, 1.6, 30), ROUND);
  const mic = put(lectern, [35, 137, 9], [0.9, 0, 0.5]);
  pen.solid(mic, new THREE.CapsuleGeometry(7, 13, 10, 28), { tone: "ink", round: true });

  return { scene, turn, middle: (-150 - (depth - ROW) * scale) / 2 };
}

export function drawRoom(chairs: number): Drawing {
  const { scene } = buildRoom(createSvgPen(), chairs);
  return drawSvg(scene, { x: ROOM.width / 2, y: ROOM.height - 10 });
}
