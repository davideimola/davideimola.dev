// One thing for each project on /projects, about 90 units wide and tall,
// standing on y = 0. A project with a mark of its own is that mark, redrawn in
// this site's line, as the Argus cover is: when the mark changes, so does this. Drawn on the server and never live, so they stay out of
// things.ts, which the shelves load in the browser.
import {
  circle,
  createSvgPen,
  type Drawing,
  drawSvg,
  type P3,
  type Pen,
} from "@davideimola/brand/objects";
import * as THREE from "three";
import { box, frame, plate, poly, put, ROUND, rod, stage } from "./shapes";
import { THINGS, type ThingName } from "./things";

type Build = (pen: Pen, g: THREE.Group) => void;

/** Keys on a ring: every key a skill. */
const keys: Build = (pen, g) => {
  const key = new THREE.Shape();
  key.absarc(0, -13, 13, Math.PI * 1.36, Math.PI * 1.64 - Math.PI * 2, true);
  const tooth: [number, number][] = [
    [3.6, -36],
    [3.6, -42],
    [10, -42],
    [10, -47],
    [3.6, -47],
    [3.6, -51],
    [12, -51],
    [12, -57],
    [3.6, -57],
    [0, -61],
    [-3.6, -58],
  ];
  for (const [x, y] of tooth) key.lineTo(x, y);
  key.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, -9.5, 5, 0, Math.PI * 2, false);
  key.holes.push(hole);
  pen.solid(g, new THREE.TorusGeometry(17, 1.8, 14, 48).translate(0, 74, 0), ROUND);
  [-0.62, 0.62, 0].forEach((lean, i) => {
    const k = put(g, [Math.sin(lean) * 17, 74 - Math.cos(lean) * 17 + 9, i * 6 - 3], [0, 0, lean]);
    pen.solid(k, plate(key, 3.5, 20));
  });
};

// The outline of Veneto, Verona and the borders between the other provinces,
// simplified from Tech in Veneto's own mark (docs/brand/mark/mark-verona.svg).
const VENETO: [number, number][] = [
  [-24.8, 43.7],
  [-33.4, 44.5],
  [-33.2, 49.6],
  [-41.8, 38.9],
  [-42.2, 31.6],
  [-38.9, 29.3],
  [-37.2, 23.8],
  [-25.6, 14.4],
  [-20.3, 12.1],
  [-15.0, 5.9],
  [-10.2, 5.2],
  [-1.6, 8.2],
  [5.9, 8.2],
  [13.5, 6.6],
  [17.8, -0.8],
  [23.8, 8.4],
  [16.4, 14.3],
  [15.4, 23.2],
  [18.0, 29.3],
  [35.3, 38.9],
  [42.8, 40.2],
  [36.2, 50.8],
  [31.0, 51.7],
  [27.7, 49.2],
  [23.6, 50.0],
  [19.3, 55.6],
  [18.4, 59.4],
  [21.7, 65.2],
  [16.0, 70.7],
  [22.8, 79.5],
  [27.5, 79.7],
  [25.8, 83.4],
  [29.1, 89.0],
  [20.5, 90.8],
  [11.9, 87.3],
  [6.4, 90.8],
  [4.3, 83.8],
  [-1.8, 82.0],
  [-2.5, 75.3],
  [1.7, 65.2],
  [-6.6, 62.5],
  [-8.6, 57.3],
  [-16.8, 57.6],
  [-19.1, 54.3],
];
const VERONA: [number, number][] = [
  [-17.6, 33.8],
  [-23.4, 43.0],
  [-33.4, 44.5],
  [-32.0, 49.0],
  [-34.4, 50.2],
  [-41.8, 38.9],
  [-42.2, 31.6],
  [-38.9, 29.3],
  [-37.2, 23.7],
  [-31.2, 20.7],
  [-26.4, 13.9],
  [-24.0, 15.4],
  [-15.4, 11.9],
  [-13.3, 13.5],
  [-15.2, 21.7],
  [-11.9, 23.6],
  [-16.6, 27.1],
];
const BORDERS: [number, number][][] = [
  [
    [-7.0, 57.8],
    [-1.0, 52.5],
  ],
  [
    [-1.0, 52.5],
    [-0.8, 41.8],
  ],
  [
    [-12.3, 21.7],
    [-7.0, 21.7],
    [-7.8, 28.3],
    [-2.7, 34.2],
    [-6.8, 40.0],
    [-0.8, 41.8],
  ],
  [
    [18.7, 58.4],
    [15.4, 60.9],
    [3.5, 53.7],
    [-1.4, 51.9],
  ],
  [
    [27.7, 49.2],
    [28.3, 43.9],
    [21.9, 42.2],
    [20.1, 36.1],
    [16.4, 37.5],
    [12.7, 34.6],
    [6.6, 38.1],
  ],
  [
    [6.6, 38.1],
    [1.6, 37.9],
    [-2.0, 42.2],
  ],
  [
    [2.3, 15.8],
    [10.6, 22.6],
    [4.7, 24.4],
    [3.1, 28.9],
    [6.8, 39.4],
  ],
  [
    [16.4, 16.6],
    [8.6, 12.1],
    [2.3, 15.8],
  ],
  [
    [4.1, 15.8],
    [-13.5, 13.9],
  ],
];

/** Tech in Veneto: the region and its provinces, Verona the one in ink. */
const veneto: Build = (pen, g) => {
  pen.solid(g, new THREE.ShapeGeometry(poly(VENETO)));
  pen.stroke(
    g,
    VENETO.map(([x, y]) => [x, y, 0.4] as P3),
    true
  );
  for (const border of BORDERS)
    pen.stroke(
      g,
      border.map(([x, y]) => [x, y, 0.4] as P3)
    );
  pen.solid(g, plate(poly(VERONA), 1), { tone: "ink" });
};

/** tsundoku: the pile of its mark, three books, staggered, the last one bound in ink. */
const pile: Build = (pen, g) => {
  const [H, D, T] = [23, 46, 3.6];
  // A binding from its end: two covers and a round spine, open where the pages show.
  const binding = (w: number) => {
    const s = new THREE.Shape();
    s.moveTo(w, 0);
    s.lineTo(H / 2, 0);
    s.absarc(H / 2, H / 2, H / 2, -Math.PI / 2, Math.PI / 2, true);
    s.lineTo(w, H);
    s.lineTo(w, H - T);
    s.lineTo(H / 2, H - T);
    s.absarc(H / 2, H / 2, H / 2 - T, Math.PI / 2, -Math.PI / 2, false);
    s.lineTo(w, T);
    s.closePath();
    return plate(s, D, 20).translate(-w / 2, 0, -D / 2);
  };
  [
    { x: 4, w: 80, way: 1, ink: true },
    { x: -3, w: 86, way: -1, ink: false },
    { x: 2, w: 72, way: 1, ink: false },
  ].forEach(({ x, w, way, ink }, i) => {
    const book = put(g, [x, i * H, 0], [0, way > 0 ? 0 : Math.PI, 0]);
    const front = way * (D / 2 - 3);
    pen.solid(book, box(w - H / 2 - 5, H - 2 * T, D - 6, H / 4 - 2.5, H / 2, 0));
    for (const at of [0.4, 0.6])
      pen.stroke(book, [
        [-w / 2 + H / 2 + 6, H * at, front + way * 0.4],
        [w / 2 - 5, H * at, front + way * 0.4],
      ]);
    pen.solid(book, binding(w), { tone: ink ? "ink" : "paper", round: true });
    // Where the round spine turns away from the reader.
    if (way > 0) {
      const [cx, r, a] = [(H - w) / 2, H / 2 + 0.3, 2.17];
      const [sx, sy] = [cx + Math.cos(a) * r, H / 2 + Math.sin(a) * r];
      pen.stroke(book, [
        [sx, sy, D / 2],
        [sx, sy, -D / 2],
      ]);
    }
  });
};

/** kanpai: a glass by the two rings of its mark, the ones glasses leave on a table, and the drop. */
const rings: Build = (pen, table) => {
  const g = put(table, [0, 3, -20]);
  g.scale.setScalar(0.88);
  const wall = new THREE.SplineCurve(
    [
      [1.8, 34],
      [10, 37],
      [16.5, 45],
      [18, 55],
      [16.5, 66],
      [14, 76],
    ].map(([r, y]) => new THREE.Vector2(r, y))
  );
  const glass = put(g, [20, 0, -34]);
  pen.solid(glass, rod(15, 2), ROUND);
  pen.solid(glass, rod(1.8, 33, 0, 2), ROUND);
  pen.solid(glass, new THREE.LatheGeometry(wall.getPoints(24), 44), ROUND);
  pen.solid(glass, new THREE.CircleGeometry(13.8, 44).rotateX(-Math.PI / 2).translate(0, 75.8, 0));
  for (const [y, r] of [
    [56, 18.2],
    [76, 14],
  ])
    pen.stroke(
      glass,
      circle(0, 0, r).map(([a, b]) => [a, y, b] as P3),
      true
    );

  // As in the mark a ring's hole sits off centre, so it is thicker on one side.
  const ring = (r: number, hole: number, off: number) => {
    const s = new THREE.Shape();
    s.absarc(0, 0, r, 0, Math.PI * 2, false);
    const inside = new THREE.Path();
    inside.absarc(off, 0, hole, 0, Math.PI * 2, true);
    s.holes.push(inside);
    return new THREE.ShapeGeometry(s, 60).rotateX(-Math.PI / 2);
  };
  pen.solid(g, ring(25, 17.5, 2).translate(-24, 0.2, -6), { tone: "ink" });
  pen.solid(g, ring(23, 17, -2).translate(6, 0.6, 14));
  pen.solid(g, new THREE.CircleGeometry(3.4, 24).rotateX(-Math.PI / 2).translate(-36, 0.4, 30), {
    tone: "ink",
  });
};

/** bindex: a binder page of nine pockets, one of them holding its card. */
const page: Build = (pen, g) => {
  const [w, h] = [17, 22];
  pen.solid(g, box(76, 88, 4, 0, 44, 0));
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 3; col++) {
      const [x, y] = [-24 + col * 20.5, 7.5 + row * 26];
      if (row === 1 && col === 1)
        pen.solid(g, box(w, h, 1, x + w / 2, y + h / 2, 2.2), { tone: "ink" });
      else pen.stroke(g, frame(x, y, w, h, 2.4), true);
    }
  for (const y of [18, 44, 70]) pen.stroke(g, circle(-31, y, 2, 2.4, 2, 14), true);
};

/** By project slug, each with the angles it is looked at from. */
export const PROJECT_THINGS: Record<string, { build: Build; yaw: number; tilt?: number }> = {
  "agent-skills": { build: keys, yaw: 0.3 },
  techinveneto: { build: veneto, yaw: 0 },
  tsundoku: { build: pile, yaw: -0.3 },
  kanpai: { build: rings, yaw: 0, tilt: 0.6 },
  bindex: { build: page, yaw: 0.3 },
};

/** The box a project's drawing is drawn in, its foot near the bottom. */
export const PROJECT_BOX = 116;

function draw({ build, yaw, tilt = 0.2 }: { build: Build; yaw: number; tilt?: number }) {
  const { scene, turn } = stage(tilt, yaw);
  build(createSvgPen(), turn);
  return drawSvg(scene, { x: PROJECT_BOX / 2, y: PROJECT_BOX - 14 });
}

export const drawProject = (slug: string): Drawing | null =>
  PROJECT_THINGS[slug] ? draw(PROJECT_THINGS[slug]) : null;

/** One of the things on the /about shelves, by itself in the same box. */
export const drawThing = (name: ThingName): Drawing => draw(THINGS[name]);
