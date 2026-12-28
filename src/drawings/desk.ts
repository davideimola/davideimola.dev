// The desk on /uses, as it really stands. One scene, but every thing on it is a
// part of its own, so the page can paint the one you are reading about.
import {
  circle,
  createSvgPen,
  type Drawing,
  drawSvg,
  type P3,
  type Pen,
} from "@davideimola/brand/objects";
import * as THREE from "three";
import { box, frame, plate, put, ROUND, rod, stage, tube } from "./shapes";
import { THINGS } from "./things";

type Build = (pen: Pen, g: THREE.Group) => void;
const TOP = 150; // the desk's height

const rounded = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r);
  s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r);
  s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
};
const slab = (w: number, d: number, h: number, r: number) =>
  plate(rounded(w, d, r), h, 8).rotateX(-Math.PI / 2);
const lines = (pen: Pen, g: THREE.Object3D, z: number, rows: [number, number, number][]) => {
  for (const [x, y, w] of rows)
    pen.stroke(g, [
      [x, y, z],
      [x + w, y, z],
    ]);
};

const desk: Build = (pen, g) => {
  pen.solid(g, box(520, 8, 210, 0, TOP - 4, 0));
  for (const s of [-1, 1]) {
    pen.solid(g, box(16, TOP - 16, 24, s * 200, (TOP - 16) / 2 + 8, -10));
    pen.solid(g, box(22, 8, 170, s * 200, 4, -5));
  }
  pen.solid(g, box(384, 12, 8, 0, TOP - 26, -10));
  // The memory presets, under the edge.
  pen.solid(g, box(44, 9, 6, 150, TOP - 13, 104));
  for (const x of [136, 145, 154, 163])
    pen.stroke(g, circle(x, TOP - 13, 1.6, 107.6, 1.6, 10), true);
};

const monitor: Build = (pen, g) => {
  pen.solid(g, slab(66, 40, 3, 6), ROUND);
  pen.solid(g, box(12, 56, 6, 0, 28, -8));
  const s = put(g, [0, 94, 0]);
  pen.solid(s, box(190, 112, 6));
  const z = 3.4;
  pen.stroke(s, frame(-90, -50, 180, 101, z), true);
  // Threads, the conversation, the diff.
  pen.stroke(s, [
    [-52, -50, z],
    [-52, 51, z],
  ]);
  pen.stroke(s, [
    [20, -50, z],
    [20, 51, z],
  ]);
  lines(pen, s, z, [
    [-83, 38, 22],
    [-83, 26, 18],
    [-83, 14, 24],
    [-83, 2, 14],
    [-42, 38, 44],
    [-42, 28, 50],
    [-42, 18, 30],
    [-42, -2, 48],
    [-42, -12, 38],
    [30, 38, 20],
    [36, 28, 38],
    [36, 18, 28],
    [30, 8, 14],
    [36, -2, 42],
    [36, -12, 24],
    [30, -22, 30],
  ]);
  pen.stroke(s, frame(-44, -42, 56, 14, z), true);
};

const portrait: Build = (pen, g) => {
  pen.solid(g, slab(58, 40, 3, 6), ROUND);
  pen.solid(g, box(12, 60, 6, 0, 30, -8));
  const s = put(g, [0, 108, 0]);
  pen.solid(s, box(104, 184, 6));
  const z = 3.4;
  pen.stroke(s, frame(-47, -86, 94, 173, z), true);
  lines(pen, s, z, [
    [-36, 70, 46],
    [-36, 54, 70],
    [-36, 45, 66],
    [-36, 36, 72],
    [-36, 27, 40],
    [-36, -26, 70],
    [-36, -35, 62],
    [-36, -44, 71],
    [-36, -53, 68],
    [-36, -62, 30],
  ]);
  pen.stroke(s, frame(-36, -14, 72, 30, z), true);
};

const webcam: Build = (pen, g) => {
  pen.solid(g, box(30, 11, 10, 0, 6, 0));
  pen.solid(g, new THREE.CylinderGeometry(4, 4, 3, 24).rotateX(Math.PI / 2).translate(0, 6, 6), {
    tone: "ink",
    round: true,
  });
};

// Closed: it works through the hub.
const laptop: Build = (pen, g) => {
  pen.solid(g, slab(92, 62, 5, 6), ROUND);
  pen.stroke(g, [
    [-9, 3.4, 31.5],
    [9, 3.4, 31.5],
  ]);
};

const hub: Build = (pen, g) => {
  pen.solid(g, box(40, 10, 18, 0, 5, 0));
  for (const x of [-14, -5, 4]) pen.stroke(g, frame(x, 3.4, 5.5, 3, 9.4), true);
  pen.stroke(g, circle(14.5, 5, 1.6, 9.4, 1.6, 10), true);
};

const keyboard: Build = (pen, g) => {
  for (const s of [-1, 1]) {
    const half = put(g, [s * 42, 0, 0], [0, -s * 0.16, 0]);
    pen.solid(half, slab(68, 46, 5, 5), ROUND);
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 4; c++)
        pen.solid(half, box(11.5, 2.4, 9.5, -22.5 + c * 15, 6.2, -13 + r * 13));
  }
  pen.stroke(g, [
    [-9, 3, -20],
    [-3, 3, -27],
    [4, 3, -27],
    [9, 3, -20],
  ]);
};

const mouse: Build = (pen, g) => {
  // Stood on its side: a palm-high hump, the thumb rest at its foot, two buttons.
  const body = put(g, [0, 0, 0], [0, 0.3, 0]);
  pen.solid(body, slab(40, 36, 4, 14), ROUND);
  const hump = put(body, [2, 3, 0], [0, 0, 0.35]);
  pen.solid(
    hump,
    new THREE.SphereGeometry(1, 40, 28, 0, Math.PI * 2, 0, Math.PI / 2).scale(13, 27, 17),
    ROUND
  );
  pen.stroke(
    hump,
    Array.from({ length: 12 }, (_, i) => {
      const a = 0.25 + (i / 11) * 1.1;
      return [
        Math.sin(0.35) * Math.cos(a) * 13.6,
        Math.sin(a) * 28,
        Math.cos(0.35) * Math.cos(a) * 17.8,
      ] as P3;
    })
  );
};

const headphones: Build = (pen, g) => {
  g.scale.setScalar(0.66);
  THINGS.headphones.build(pen, g);
};

const airpods: Build = (pen, g) => {
  pen.solid(g, plate(rounded(24, 20, 8), 10, 10).translate(0, 10, -5), ROUND);
  pen.stroke(g, [
    [-12, 13, 5.4],
    [12, 13, 5.4],
  ]);
};

// On a boom arm clamped behind the monitors; the fork hangs from its tip.
const microphone: Build = (pen, g) => {
  const [foot, elbow, tip]: P3[] = [
    [66, 10, -96],
    [66, 180, -88],
    [0, 116, 0],
  ];
  pen.solid(g, tube([foot, elbow], 3, 8), ROUND);
  pen.solid(g, tube([elbow, tip], 3, 8), ROUND);
  pen.solid(g, new THREE.SphereGeometry(5.5, 24, 18).translate(...elbow), ROUND);
  const fork: P3[] = [
    [-18, 82, 0],
    [-18, 100, 0],
    [-11, 107, 0],
    [0, 109, 0],
    [11, 107, 0],
    [18, 100, 0],
    [18, 82, 0],
  ];
  pen.solid(g, tube(fork, 1.9, 60), ROUND);
  pen.solid(g, rod(3, 10, 0, 107, 0), ROUND);
  pen.solid(g, plate(rounded(29, 56, 8), 18, 10).translate(0, 72, -9), ROUND);
  for (const y of [94, 88, 82, 76, 70])
    pen.stroke(g, [
      [-10, y, 9.4],
      [10, y, 9.4],
    ]);
  pen.stroke(g, circle(0, 55, 4.4, 9.4), true);
};

// The pair that travels waits on the bag, under the desk.
const travel: Build = (pen, g) => {
  pen.solid(g, plate(rounded(78, 88, 22), 34, 12).translate(0, 44, -17), ROUND);
  pen.solid(g, new THREE.TorusGeometry(9, 2, 12, 24, Math.PI).translate(0, 87, 0), ROUND);
  pen.solid(g, plate(rounded(58, 40, 10), 9, 10).translate(0, 26, 17), ROUND);
  pen.stroke(g, [
    [-22, 38, 26.4],
    [22, 38, 26.4],
  ]);
  const pair = put(g, [0, 30, 32], [0, 0.35, 0]);
  pair.scale.setScalar(0.62);
  THINGS.headphones.build(pen, pair);
};

const tablet: Build = (pen, g) => {
  pen.solid(g, slab(82, 60, 3, 5), ROUND);
  pen.stroke(
    g,
    [
      [-36, 3.4, -25],
      [36, 3.4, -25],
      [36, 3.4, 25],
      [-36, 3.4, 25],
    ],
    true
  );
  // A first sketch: two boxes and the arrow between them.
  pen.stroke(
    g,
    [
      [-28, 3.4, -14],
      [-10, 3.4, -14],
      [-10, 3.4, 0],
      [-28, 3.4, 0],
    ],
    true
  );
  pen.stroke(
    g,
    [
      [8, 3.4, -4],
      [26, 3.4, -4],
      [26, 3.4, 12],
      [8, 3.4, 12],
    ],
    true
  );
  pen.stroke(g, [
    [-10, 3.4, -7],
    [-1, 3.4, -7],
    [-1, 3.4, 4],
    [7, 3.4, 4],
  ]);
  const pencil = put(g, [50, 2.4, 0], [0, 0.12, 0]);
  pen.solid(pencil, new THREE.CylinderGeometry(2.2, 2.2, 52, 18).rotateX(Math.PI / 2), ROUND);
};

const paper: Build = (pen, g) => {
  const y = 4.4;
  pen.solid(g, box(58, 4, 74, 0, 2, 0));
  for (const [z, w] of [
    [-24, 40],
    [-14, 34],
    [-4, 42],
    [6, 22],
  ])
    pen.stroke(g, [
      [-20, y, z],
      [-20 + w, y, z],
    ]);
  const pencil = put(g, [12, 6.4, 18], [0, 0.7, 0]);
  pen.solid(pencil, new THREE.CylinderGeometry(2.4, 2.4, 44, 6).rotateX(Math.PI / 2));
  pen.solid(
    pencil,
    new THREE.CylinderGeometry(0.3, 2.4, 8, 6).rotateX(Math.PI / 2).translate(0, 0, 26)
  );
};

const chair: Build = (pen, g) => {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const arm = put(g, [0, 0, 0], [0, a, 0]);
    pen.solid(arm, box(44, 5, 8, 24, 12, 0));
    pen.solid(
      arm,
      new THREE.CylinderGeometry(5, 5, 6, 20).rotateX(Math.PI / 2).translate(44, 5, 0),
      ROUND
    );
  }
  pen.solid(g, rod(5, 52, 0, 12, 0), ROUND);
  pen.solid(g, slab(92, 84, 15, 16).translate(0, 64, 4), ROUND);
  for (const s of [-1, 1]) {
    pen.solid(g, box(5, 34, 9, s * 51, 87, 0));
    pen.solid(g, box(13, 5, 46, s * 51, 106, 4));
  }
  const back = put(g, [0, 78, -34], [-0.16, 0, 0]);
  const s = new THREE.Shape();
  s.moveTo(-34, 0);
  s.lineTo(34, 0);
  s.bezierCurveTo(44, 30, 50, 60, 46, 84);
  s.bezierCurveTo(42, 98, 32, 100, 31, 116);
  s.quadraticCurveTo(30, 140, 16, 142);
  s.lineTo(-16, 142);
  s.quadraticCurveTo(-30, 140, -31, 116);
  s.bezierCurveTo(-32, 100, -42, 98, -46, 84);
  s.bezierCurveTo(-50, 60, -44, 30, -34, 0);
  pen.solid(back, plate(s, 13, 16).translate(0, 0, -6));
  for (const x of [-1, 1])
    pen.stroke(back, [
      [x * 24, 4, 7.4],
      [x * 30, 50, 7.4],
      [x * 27, 88, 7.4],
      [x * 18, 108, 7.4],
    ]);
  pen.solid(back, plate(rounded(38, 20, 7), 7, 8).translate(0, 122, 7));
};

// Back to front, so the one on top is the one the pointer finds.
const PARTS = {
  desk: { build: desk, at: [0, 0, 0], yaw: 0 },
  travel: { build: travel, at: [-90, 0, 40], yaw: 0.2 },
  portrait: { build: portrait, at: [132, TOP, -50], yaw: -0.22 },
  monitor: { build: monitor, at: [-28, TOP, -52], yaw: 0.04 },
  webcam: { build: webcam, at: [-28, TOP + 150, -52], yaw: 0.04 },
  laptop: { build: laptop, at: [-44, TOP, -9], yaw: 0.04 },
  headphones: { build: headphones, at: [226, TOP, -22], yaw: 0.5 },
  hub: { build: hub, at: [36, TOP, -8], yaw: -0.06 },
  airpods: { build: airpods, at: [236, TOP, 62], yaw: -0.2 },
  tablet: { build: tablet, at: [-172, TOP, 40], yaw: 0.16 },
  microphone: { build: microphone, at: [-166, TOP, 6], yaw: 0.18 },
  keyboard: { build: keyboard, at: [-16, TOP, 66], yaw: 0 },
  mouse: { build: mouse, at: [96, TOP, 66], yaw: 0 },
  paper: { build: paper, at: [172, TOP, 52], yaw: -0.2 },
  chair: { build: chair, at: [345, 0, 60], yaw: -0.75 },
} satisfies Record<string, { build: Build; at: P3; yaw: number }>;
export type DeskThing = keyof typeof PARTS;
export const DESK = { width: 720, height: 416 };

export interface DeskPart {
  thing: DeskThing;
  /** Its own ink. */
  drawing: Drawing;
  /** The same thing painted red, less whatever stands in front of it. */
  red: Drawing["fills"];
}

const TILT = 0.36;

// The others only stand in the way: their lines are drawn red and thrown away.
const ghost = (pen: Pen): Pen => ({
  solid: (into, geometry, o) => pen.solid(into, geometry, { glass: o?.glass, line: "red" }),
  stroke: () => new THREE.Object3D(),
});
// Cut small: the pen samples each triangle to find what stands in front of it,
// and a mouse slips between the samples of a whole desk top. Every triangle is
// cut the same number of times, so neighbours still meet along their edges.
function cutSmall(geometry: THREE.BufferGeometry) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const pos = flat.getAttribute("position");
  const corner = (i: number) => new THREE.Vector3().fromBufferAttribute(pos, i);
  let longest = 0;
  for (let i = 0; i < pos.count; i += 3)
    for (let k = 0; k < 3; k++)
      longest = Math.max(longest, corner(i + k).distanceTo(corner(i + ((k + 1) % 3))));
  const n = Math.max(1, Math.ceil(Math.min(longest / 36, Math.sqrt(20000 / pos.count))));
  const out: number[] = [];
  for (let i = 0; i < pos.count; i += 3) {
    const [a, b, c] = [corner(i), corner(i + 1), corner(i + 2)];
    const at = (u: number, v: number) =>
      new THREE.Vector3()
        .addScaledVector(a, (n - u - v) / n)
        .addScaledVector(b, u / n)
        .addScaledVector(c, v / n)
        .toArray();
    for (let u = 0; u < n; u++)
      for (let v = 0; v < n - u; v++) {
        out.push(...at(u, v), ...at(u + 1, v), ...at(u, v + 1));
        if (u + v < n - 1) out.push(...at(u + 1, v), ...at(u + 1, v + 1), ...at(u, v + 1));
      }
  }
  const cut = new THREE.BufferGeometry();
  cut.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  cut.computeVertexNormals();
  return cut;
}
const painted = (pen: Pen): Pen => ({
  ...pen,
  solid: (into, geometry, o) =>
    pen.solid(into, cutSmall(geometry), { ...o, tone: o?.tone === "ink" ? "ink" : "red" }),
});

function look(name: DeskThing, own: (pen: Pen) => Pen): Drawing {
  const pen = createSvgPen();
  const { scene, turn } = stage(TILT, 0);
  for (const [key, part] of Object.entries(PARTS) as [DeskThing, (typeof PARTS)[DeskThing]][])
    part.build(key === name ? own(pen) : ghost(pen), put(turn, part.at as P3, [0, part.yaw, 0]));
  return drawSvg(scene, { x: 285, y: 356 });
}

let cache: DeskPart[] | null = null;
export function drawDesk(): DeskPart[] {
  cache ??= (Object.keys(PARTS) as DeskThing[]).map((thing) => {
    const plain = look(thing, (p) => p);
    return {
      thing,
      drawing: {
        fills: plain.fills,
        strokes: plain.strokes.filter((s) => s.tone !== "red"),
      },
      red: look(thing, painted).fills,
    };
  });
  return cache;
}
