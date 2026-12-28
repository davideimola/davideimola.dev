// The covers, one scene each: a thing the reader can name, exactly one red
// detail (docs/brand.md in the brand repo, "Drawings"). To add one, write its
// scene, list it in COVERS and run `pnpm covers`.
import { circle, type P3, type Pen, type Tone } from "@davideimola/brand/objects";
import * as THREE from "three";
import {
  box,
  dashed,
  featherEye,
  frame,
  ground,
  plate,
  poly,
  put,
  RED,
  REDROUND,
  ROUND,
  rod,
  stage,
  tube,
} from "./shapes";

/** The front door is barred and locked. The one round the corner is open. */
function twoDoors(pen: Pen): THREE.Group {
  const scene = new THREE.Group();
  scene.rotation.x = 0.2;
  pen.stroke(scene, [
    [-190, 0, -20],
    [205, 0, -20],
  ]);
  const house = new THREE.Group();
  house.rotation.y = -0.66;
  scene.add(house);
  const [W, H, D] = [176, 128, 150];
  pen.solid(house, box(W, H, D, 0, H / 2, 0));
  pen.solid(house, box(W + 14, 9, D + 14, 0, H + 4.5, 0));

  const f = D / 2;
  pen.solid(house, box(62, 98, 1, -14, 49, f + 0.5));
  for (const [y, h] of [
    [72, 30],
    [20, 22],
  ])
    pen.stroke(
      house,
      [
        [-35, y - h / 2, f + 1.4],
        [7, y - h / 2, f + 1.4],
        [7, y + h / 2, f + 1.4],
        [-35, y + h / 2, f + 1.4],
      ] as P3[],
      true
    );
  pen.solid(house, box(86, 11, 6, -14, 46, f + 6));
  for (const x of [-60, 32]) pen.solid(house, box(10, 24, 12, x, 46, f + 6));
  pen.solid(house, new THREE.TorusGeometry(12, 2.6, 14, 32, Math.PI).translate(-14, 45, f + 15), {
    round: true,
  });
  pen.solid(house, box(36, 28, 8, -14, 32, f + 15));
  pen.stroke(house, [
    [-14, 36, f + 19.4],
    [-14, 27, f + 19.4],
  ]);
  for (const [x, y, l] of [
    [-78, 108, 22],
    [-70, 98, 16],
    [48, 104, 24],
    [58, 22, 16],
  ])
    pen.stroke(house, [
      [x, y, f + 0.4],
      [x + l, y, f + 0.4],
    ]);

  const s = W / 2;
  const hole = new THREE.PlaneGeometry(56, 98).rotateY(Math.PI / 2);
  pen.solid(house, hole.translate(s + 0.6, 49, -8), { tone: "ink" });
  const leaf = new THREE.Group();
  leaf.position.set(s + 1, 0, -36);
  leaf.rotation.y = -0.5;
  pen.solid(leaf, box(56, 98, 6, 28, 49, 0));
  pen.solid(leaf, new THREE.SphereGeometry(3, 16, 12).translate(47, 54, 6), { round: true });
  house.add(leaf);

  const letter = new THREE.Group();
  letter.position.set(s + 84, 30, 52);
  letter.rotation.set(-0.15, 0.72, 0.2);
  pen.solid(letter, box(54, 34, 2), { tone: "red" });
  pen.stroke(letter, [
    [-27, 17, 1.5],
    [0, -3, 1.5],
    [27, 17, 1.5],
  ]);
  house.add(letter);
  return scene;
}

function chair(pen: Pen, tone: Tone): THREE.Group {
  const g = new THREE.Group();
  for (const x of [-18, 18]) {
    for (const z of [-16, 16]) pen.solid(g, rod(3.4, 41, x, 0, z), { round: true, tone });
    pen.solid(g, rod(3.4, 22, x, 48.5, -17), { round: true, tone });
  }
  pen.solid(g, box(48, 7, 44, 0, 45, 0), { tone });
  pen.solid(g, box(48, 28, 6, 0, 85, -17), { tone });
  return g;
}

/** A table for two: one chair tucked in, one red chair pulled out for someone. */
function tableForTwo(pen: Pen): THREE.Group {
  const scene = new THREE.Group();
  scene.rotation.x = 0.3;
  pen.stroke(scene, [
    [-205, 0, -30],
    [205, 0, -30],
  ]);
  pen.solid(scene, rod(36, 5, 0, 0, 0, 30), { round: true });
  pen.solid(scene, rod(5, 72, 0, 5, 0), { round: true });
  pen.solid(scene, new THREE.CylinderGeometry(82, 82, 8, 90).translate(0, 80, 0), { round: true });

  const laptop = new THREE.Group();
  laptop.position.set(-28, 84, -4);
  laptop.rotation.y = 0.35;
  pen.solid(laptop, box(54, 5, 36, 0, 2.5, 0));
  const lid = new THREE.Group();
  lid.position.set(0, 6, -18);
  lid.rotation.x = -0.62;
  pen.solid(lid, box(54, 4, 36, 0, 2, 18));
  laptop.add(lid);
  scene.add(laptop);

  for (const [x, z, turn] of [
    [22, -26, 2.7],
    [42, 18, 0.35],
  ]) {
    const cup = new THREE.Group();
    cup.position.set(x, 84, z);
    cup.rotation.y = turn;
    pen.solid(
      cup,
      new THREE.TorusGeometry(5.5, 1.9, 12, 24, Math.PI)
        .rotateZ(-Math.PI / 2)
        .translate(11, 9.5, 0),
      { round: true }
    );
    pen.solid(cup, rod(8.5, 18, 0, 0, 0, 11), { round: true });
    scene.add(cup);
  }

  const mine = chair(pen, "paper");
  mine.position.set(-98, 0, -8);
  mine.rotation.y = Math.PI / 2 - 0.28;
  scene.add(mine);
  const yours = chair(pen, "red");
  yours.position.set(142, 0, 22);
  yours.rotation.y = -Math.PI / 2 + 0.75;
  scene.add(yours);
  return scene;
}

/** Locked archive boxes, and the one key that opened them broken in two. */
function brokenKey(pen: Pen): THREE.Group {
  const scene = new THREE.Group();
  scene.rotation.x = 0.24;
  pen.stroke(scene, [
    [-205, 0, -40],
    [205, 0, -40],
  ]);
  const pile = new THREE.Group();
  pile.position.set(62, 0, 0);
  pile.rotation.y = -0.42;
  scene.add(pile);
  const [w, h, d] = [66, 50, 58];
  for (const [x, y] of [
    [-70, 0],
    [0, 0],
    [70, 0],
    [-35, 1],
    [35, 1],
    [0, 2],
  ]) {
    const b = new THREE.Group();
    b.position.set(x, y * (h + 1), 0);
    pen.solid(b, box(w - 5, h - 13, d - 5, 0, (h - 13) / 2, 0));
    pen.solid(b, box(w, 13, d, 0, h - 6.5, 0));
    const z = (d - 5) / 2 + 0.5;
    pen.stroke(
      b,
      [
        [-14, 20, z],
        [14, 20, z],
        [14, 30, z],
        [-14, 30, z],
      ],
      true
    );
    pen.stroke(b, circle(0, 10, 3, z), true);
    pile.add(b);
  }

  const red = { tone: "red", round: true } as const;
  const lying = (r: number, l: number) =>
    new THREE.CylinderGeometry(r, r, l, 30).rotateZ(Math.PI / 2).translate(l / 2, 0, 0);
  const head = new THREE.Group();
  head.position.set(-158, 25, 62);
  head.rotation.set(0, 0.3, -0.1);
  pen.solid(head, new THREE.TorusGeometry(18, 6.5, 20, 56), red);
  pen.solid(head, lying(5.5, 26).translate(23, 0, 0), red);
  scene.add(head);
  const bit = new THREE.Group();
  bit.position.set(-92, 27, 70);
  bit.rotation.set(0, 0.2, -0.42);
  pen.solid(bit, lying(5.5, 50), red);
  pen.solid(bit, box(7, 16, 6, 30, -12, 0), { tone: "red" });
  pen.solid(bit, box(7, 12, 6, 43, -10, 0), { tone: "red" });
  scene.add(bit);
  return scene;
}

/** Three tools on a board. The wrench still wears its shop tag. */
function unusedTool(pen: Pen): THREE.Group {
  const scene = new THREE.Group();
  scene.rotation.x = 0.12;
  const board = new THREE.Group();
  board.rotation.y = 0.42;
  scene.add(board);
  pen.solid(board, box(270, 172, 12));
  const face = 6.6;
  for (const x of [-115, -38, 38, 115])
    for (const y of [-68, 0, 68])
      if (y !== 0 || Math.abs(x) > 100)
        pen.solid(board, new THREE.CircleGeometry(3.2, 20).translate(x, y, face), { tone: "ink" });

  const hammer = new THREE.Group();
  hammer.position.set(-76, 0, face + 14);
  pen.solid(hammer, rod(6.5, 100, 0, -62, 0), { round: true });
  pen.solid(hammer, box(34, 20, 20, -2, 46, 0));
  pen.solid(
    hammer,
    new THREE.CylinderGeometry(13, 13, 11, 36).rotateZ(Math.PI / 2).translate(-24, 46, 0),
    { round: true }
  );
  board.add(hammer);

  const wrench = new THREE.Shape();
  wrench.moveTo(-8, -26);
  wrench.lineTo(-8, 22);
  wrench.absarc(0, 42, 20, -Math.PI / 2 - 0.42, -Math.PI / 2 + 0.42, true);
  wrench.lineTo(8, -26);
  wrench.absarc(0, -44, 20, Math.PI / 2 - 0.42, -Math.PI / 2 + 0.5, true);
  wrench.lineTo(9, -42);
  wrench.lineTo(-9, -42);
  wrench.absarc(0, -44, 20, -Math.PI / 2 - 0.5, Math.PI / 2 + 0.42, true);
  const eye = new THREE.Path();
  eye.absarc(0, 42, 8, 0, Math.PI * 2, true);
  wrench.holes.push(eye);
  pen.solid(
    board,
    new THREE.ExtrudeGeometry(wrench, {
      depth: 9,
      bevelEnabled: false,
      curveSegments: 40,
    }).translate(0, 0, face + 6)
  );

  const driver = new THREE.Group();
  driver.position.set(80, 0, face + 12);
  pen.solid(driver, rod(3.2, 52, 0, -58, 0), { round: true });
  pen.solid(driver, rod(10, 46, 0, -8, 0, 12), { round: true });
  pen.solid(driver, rod(7, 6, 0, -14, 0, 7), { round: true });
  board.add(driver);

  const tag = new THREE.Shape();
  tag.moveTo(-9, 0);
  tag.lineTo(9, 0);
  tag.lineTo(18, -12);
  tag.lineTo(18, -50);
  tag.lineTo(-18, -50);
  tag.lineTo(-18, -12);
  tag.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, -13, 4, 0, Math.PI * 2, true);
  tag.holes.push(hole);
  const label = new THREE.Group();
  label.position.set(30, 14, face + 30);
  label.rotation.set(0, -0.25, 0.3);
  pen.solid(
    label,
    new THREE.ExtrudeGeometry(tag, { depth: 3, bevelEnabled: false, curveSegments: 20 }),
    { tone: "red" }
  );
  board.add(label);
  const string = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(3, 36, face + 16),
    new THREE.Vector3(30, 34, face + 30),
    new THREE.Vector3(33.5, 2, face + 34)
  );
  pen.stroke(
    board,
    string.getPoints(20).map((p) => [p.x, p.y, p.z] as P3)
  );
  return scene;
}

/** A sheet with a folded corner and its lines, standing, its foot at the origin. */
function sheet(pen: Pen, into: THREE.Object3D, w: number, h: number, lines: number) {
  const f = w * 0.26;
  pen.solid(
    into,
    plate(
      poly([
        [-w / 2, 0],
        [w / 2, 0],
        [w / 2, h - f],
        [w / 2 - f, h],
        [-w / 2, h],
      ]),
      2
    )
  );
  const z = 2.6;
  pen.stroke(into, [
    [w / 2 - f, h, z],
    [w / 2 - f, h - f, z],
    [w / 2, h - f, z],
  ]);
  for (let i = 0; i < lines; i++) {
    const y = h - f - 8 - i * ((h - f - 18) / Math.max(1, lines - 1));
    pen.stroke(into, [
      [-w / 2 + 10, y, z],
      [w / 2 - (i % 2 ? 20 : 11), y, z],
    ]);
  }
}

function timeCapsule(pen: Pen) {
  const { scene, turn } = stage(0.22, -0.3);
  ground(pen, scene, 130, -20);
  const wall = [
    [0, 0],
    [46, 0],
    [50, 4],
    [50, 84],
    [46, 96],
    [34, 106],
    [30, 112],
    [30, 122],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const jar = new THREE.LatheGeometry(new THREE.SplineCurve(wall.slice(1)).getPoints(60), 80);
  pen.solid(turn, jar, { round: true, glass: true });
  pen.solid(turn, rod(35, 20, 0, 122, 0), ROUND);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    pen.stroke(turn, [
      [Math.cos(a) * 35.4, 126, Math.sin(a) * 35.4],
      [Math.cos(a) * 35.4, 138, Math.sin(a) * 35.4],
    ]);
  }
  const note = put(turn, [-2, 17, 4], [0.1, -0.75, 0.2]);
  pen.solid(note, new THREE.CylinderGeometry(12, 12, 58, 40).rotateZ(Math.PI / 2), REDROUND);
  const end = put(note, [29.6, 0, 0], [0, Math.PI / 2, 0]);
  pen.stroke(
    end,
    Array.from({ length: 40 }, (_, i) => {
      const a = (i / 39) * Math.PI * 4;
      const r = 9.5 * (1 - i / 48);
      return [Math.cos(a) * r, Math.sin(a) * r, 0];
    })
  );
  return scene;
}

function yearChecklist(pen: Pen) {
  const { scene, turn } = stage(0.16, -0.5);
  pen.solid(turn, box(132, 178, 8, 0, 89, 0));
  pen.solid(turn, box(114, 150, 2, 0, 80, 5));
  pen.solid(turn, box(46, 18, 12, 0, 172, 6));
  pen.solid(turn, new THREE.TorusGeometry(8, 2.4, 14, 30, Math.PI).translate(0, 181, 6), ROUND);
  const z = 6.7;
  const marks: P3[][][] = [
    [
      [
        [3, 7, z],
        [6, 3, z],
        [11, 11, z],
      ],
    ],
    [
      [
        [3, 3, z],
        [11, 11, z],
      ],
      [
        [3, 11, z],
        [11, 3, z],
      ],
    ],
    [
      [
        [3, 7, z],
        [11, 7, z],
      ],
    ],
  ];
  [0, 1, 2, 0].forEach((mark, i) => {
    const row = put(turn, [-46, 130 - i * 24, 0]);
    pen.stroke(row, frame(0, 0, 14, 14, z), true);
    for (const m of marks[mark]) pen.stroke(row, m);
    pen.stroke(row, [
      [26, 7, z],
      [[86, 66, 90, 74][i], 7, z],
    ]);
  });
  const last = put(turn, [-46, 28, 0]);
  pen.stroke(last, frame(0, 0, 14, 14, z), true);
  pen.stroke(last, [
    [34, 7, z],
    [84, 7, z],
  ]);
  const tick = poly([
    [-8, 12],
    [0, 20],
    [8, 10],
    [28, 40],
    [36, 33],
    [9, -8],
  ]);
  pen.solid(last, plate(tick, 8).translate(0, 0, z + 3), RED);
  return scene;
}

function compass(pen: Pen) {
  const { scene, turn } = stage(0.4, -0.45);
  pen.solid(turn, new THREE.CylinderGeometry(76, 76, 20, 110).rotateX(Math.PI / 2), ROUND);
  const z = 10.6;
  pen.stroke(turn, circle(0, 0, 63, z, 63, 90), true);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 ? 55 : 50;
    pen.stroke(turn, [
      [Math.cos(a) * 63, Math.sin(a) * 63, z],
      [Math.cos(a) * r, Math.sin(a) * r, z],
    ]);
  }
  const needle = put(turn, [0, 0, z + 4]);
  const half = (s: number) =>
    plate(
      poly([
        [-12, 0],
        [12, 0],
        [0, 44 * s],
      ]),
      6
    );
  pen.solid(needle, half(-1));
  pen.solid(needle, half(1), RED);
  pen.solid(
    needle,
    new THREE.CylinderGeometry(5, 5, 5, 30).rotateX(Math.PI / 2).translate(0, 0, 9),
    ROUND
  );
  const star = poly(
    Array.from({ length: 8 }, (_, i) => {
      const a = Math.PI / 2 + (i * Math.PI) / 4;
      const r = i % 2 ? 6 : 19;
      return [Math.cos(a) * r, Math.sin(a) * r];
    })
  );
  pen.solid(turn, plate(star, 6).translate(0, 116, 4));
  return scene;
}

function openDrawer(pen: Pen) {
  const { scene, turn } = stage(0.26, -0.55);
  ground(pen, scene, 190, -50);
  const [W, H, D] = [96, 174, 84];
  pen.solid(turn, box(W, H, D, 0, H / 2, 0));
  const f = D / 2;
  const front = (into: THREE.Object3D, y: number, z: number) => {
    pen.solid(into, box(84, 48, 5, 0, y, z));
    pen.solid(into, box(26, 5, 5, 0, y + 6, z + 5));
  };
  front(turn, 143, f + 2.5);
  front(turn, 31, f + 2.5);
  pen.solid(turn, box(84, 50, 1, 0, 87, f), { tone: "ink" });
  const out = 58;
  for (const x of [-37, 37]) pen.solid(turn, box(4, 34, out, x, 82, f + out / 2));
  pen.solid(turn, box(70, 3, out, 0, 66, f + out / 2));
  const inside: [number, number, number, boolean][] = [
    [-16, 14, 0.22, false],
    [16, 24, -0.26, false],
    [0, 38, 0.06, true],
  ];
  for (const [x, z, lean, red] of inside) {
    const s = put(turn, [x, 68, f + z], [-0.12, 0, lean]);
    pen.solid(s, box(38, 62, 1.6, 0, 31, 0), red ? RED : {});
  }
  front(turn, 87, f + out);
  for (const [x, z, a] of [
    [-128, 40, 0.5],
    [112, 62, -0.4],
    [140, -4, 0.7],
  ]) {
    const s = put(scene, [x, 1, z], [-1.05, 0, a]);
    pen.solid(s, box(36, 48, 1.6, 0, 20, 0));
  }
  return scene;
}

function buriedKey(pen: Pen) {
  const { scene, turn } = stage(0.3, -0.5);
  const [W, H, D] = [236, 132, 84];
  pen.solid(turn, box(W, H, D, 0, H / 2, 0));
  const f = D / 2 + 0.5;
  const s = W / 2 + 0.5;
  for (const [i, y] of [110, 86, 26].entries()) {
    const wave = (t: number) => y + Math.sin(t * 5 + i * 1.7) * 4;
    pen.stroke(
      turn,
      Array.from({ length: 49 }, (_, k) => [-W / 2 + (W * k) / 48, wave(k / 48), f] as P3)
    );
    pen.stroke(
      turn,
      Array.from({ length: 17 }, (_, k) => [s, wave(1 + k / 40), D / 2 - (D * k) / 16] as P3)
    );
  }
  for (const [x, y, r] of [
    [-86, 98, 6],
    [30, 99, 5],
    [84, 72, 7],
    [-94, 40, 6],
    [92, 12, 5],
    [-30, 12, 7],
  ])
    pen.stroke(turn, circle(x, y, r, f, r * 0.6), true);
  const key = put(turn, [-44, 56, f + 5], [0, 0, 0.1]);
  pen.solid(key, new THREE.TorusGeometry(14, 5, 18, 50), REDROUND);
  pen.solid(
    key,
    new THREE.CylinderGeometry(4.6, 4.6, 74, 28).rotateZ(Math.PI / 2).translate(55, 0, 0),
    REDROUND
  );
  pen.solid(key, box(7, 15, 5, 72, -10, 0), RED);
  pen.solid(key, box(7, 11, 5, 85, -8, 0), RED);
  const sprout = put(turn, [-48, H, 6]);
  pen.stroke(sprout, [
    [0, 0, 0],
    [0, 20, 0],
  ]);
  for (const side of [-1, 1]) {
    const leaf = new THREE.Shape();
    leaf.moveTo(0, 0);
    leaf.quadraticCurveTo(side * 4, 14, side * 20, 15);
    leaf.quadraticCurveTo(side * 17, 1, 0, 0);
    pen.solid(sprout, plate(leaf, 1.5).translate(0, 19, 0));
  }
  return scene;
}

function liftedContainer(pen: Pen) {
  const { scene, turn } = stage(0.26, -0.5);
  const [w, h, d] = [70, 32, 36];
  const container = (into: THREE.Object3D, at: P3, red = false) => {
    const c = put(into, at);
    pen.solid(c, box(w, h, d, 0, h / 2, 0), red ? RED : {});
    for (const x of [-21, -7, 7, 21])
      pen.stroke(c, [
        [x, 8, d / 2 + 0.5],
        [x, h - 8, d / 2 + 0.5],
      ]);
    return c;
  };
  [3, 2, 1, 2].forEach((n, i) => {
    for (let k = 0; k < n; k++) container(turn, [(i - 1.5) * (w + 3), k * (h + 1), 0]);
  });
  const up = container(turn, [0.5 * (w + 3), 92, 0], true);
  const top: P3 = [0, h + 34, 0];
  for (const x of [-28, 28]) for (const z of [-12, 12]) pen.stroke(up, [[x, h, z], top]);
  pen.solid(up, new THREE.TorusGeometry(7, 2.4, 14, 34).translate(0, h + 42, 0), ROUND);
  pen.solid(up, rod(2.4, 20, 0, h + 50, 0), ROUND);
  return scene;
}

function caughtCommit(pen: Pen) {
  const { scene, turn } = stage(0.32, -0.5);
  ground(pen, scene, 130, -50);
  const [W, H, D] = [104, 44, 66];
  // An open box: four walls, so the inside shows.
  pen.solid(turn, box(W, H, 3, 0, H / 2, -D / 2));
  for (const x of [-W / 2, W / 2]) pen.solid(turn, box(3, H, D - 3, x, H / 2, 0));
  for (const side of [-1, 1]) {
    const flap = put(turn, [(side * W) / 2, H, 0], [0, 0, side * -0.95]);
    pen.solid(flap, box(3, 26, D, 0, 13, 0));
  }
  const page = put(turn, [0, 28, 0], [0, 0.12, 0.06]);
  sheet(pen, page, 66, 84, 4);
  pen.solid(turn, box(W, H, 3, 0, H / 2, D / 2));
  const hook = put(turn, [-14, 124, 5], [0, 0.3, 0]);
  pen.solid(
    hook,
    tube(
      [
        [14, 62, 0],
        [14, 36, 0],
        [14, 8, 0],
        [10, -8, 0],
        [-2, -14, 0],
        [-14, -8, 0],
        [-17, 6, 0],
      ],
      4.2
    ),
    REDROUND
  );
  pen.solid(hook, new THREE.ConeGeometry(8, 14, 30).translate(-17, 12, 0), REDROUND);
  return scene;
}

function straightLines(pen: Pen) {
  const { scene, turn } = stage(0.1, -0.35);
  for (let i = 0; i < 4; i++)
    for (const side of [-1, 1])
      pen.stroke(
        turn,
        Array.from({ length: 90 }, (_, k) => {
          const t = k / 89;
          const amp = 34 * Math.min(1, t * 2.4);
          return [
            side * (56 + t * 128),
            24 - i * 16 + Math.sin(t * (7 + i) + i * 2 + side) * amp,
            Math.cos(t * 6 + i * 1.6) * 34 * t - 4,
          ] as P3;
        })
      );
  pen.solid(turn, new THREE.CylinderGeometry(62, 62, 3, 90).rotateX(Math.PI / 2), ROUND);
  pen.solid(turn, new THREE.TorusGeometry(64, 5.5, 20, 100), ROUND);
  for (const y of [28, 10, -26]) {
    const x = Math.sqrt(57 ** 2 - y ** 2);
    pen.stroke(turn, [
      [-x, y, 2.2],
      [x, y, 2.2],
    ]);
  }
  pen.solid(
    turn,
    new THREE.CylinderGeometry(3.6, 3.6, 112, 24).rotateZ(Math.PI / 2).translate(0, -8, 5),
    REDROUND
  );
  const handle = put(turn, [49, -49, 0], [0, 0, Math.PI / 4]);
  pen.solid(handle, rod(4, 16, 0, -18, 0), ROUND);
  pen.solid(handle, rod(9.5, 62, 0, -80, 0), ROUND);
  return scene;
}

function secondSite(pen: Pen) {
  const { scene, turn } = stage(0.2, -0.45);
  const old = put(turn, [-62, 30, -56], [0, 0, 0.12]);
  for (const outline of [
    frame(-80, 0, 160, 118, 0),
    frame(-66, 16, 42, 38, 0),
    frame(-14, 16, 42, 38, 0),
  ])
    dashed(pen, old, [...outline, outline[0]]);
  for (const [y, x] of [
    [104, 80],
    [84, 30],
    [70, 4],
  ])
    dashed(pen, old, [
      [y === 104 ? -80 : -66, y, 0],
      [x, y, 0],
    ]);
  pen.solid(turn, box(184, 134, 12, 0, 67, 0));
  const z = 6.6;
  pen.stroke(turn, [
    [-92, 117, z],
    [92, 117, z],
  ]);
  for (const x of [-82, -70, -58]) pen.stroke(turn, circle(x, 125.5, 2.6, z), true);
  for (const [x, y] of [
    [24, 100],
    [-8, 88],
  ])
    pen.stroke(turn, [
      [-78, y, z],
      [x, y, z],
    ]);
  for (const x of [-78, -24, 30]) pen.solid(turn, box(48, 56, 6, x + 24, 42, 9));
  const square = poly([
    [0, 0],
    [74, 0],
    [0, 74],
  ]);
  square.holes.push(
    poly([
      [13, 13],
      [13, 42],
      [42, 13],
    ])
  );
  const tool = put(turn, [54, 82, 20], [0, 0, 0]);
  pen.solid(tool, plate(square, 5), RED);
  return scene;
}

function risingRows(pen: Pen) {
  const { scene, turn } = stage(0.3, 0);
  ground(pen, scene, 165, -10);
  [2, 4, 6].forEach((n, i) => {
    for (let k = 0; k < n; k++) pen.solid(turn, rod(36, 17, (i - 1) * 92, k * 18.5, 0), ROUND);
  });
  const up = poly([
    [-34, 0],
    [0, 32],
    [34, 0],
    [34, 14],
    [0, 46],
    [-34, 14],
  ]);
  const arrow = put(turn, [92, 140, 0], [0, -0.45, 0]);
  pen.solid(arrow, plate(up, 14).translate(0, 0, -7), RED);
  return scene;
}

function sealedLetter(pen: Pen) {
  const { scene, turn } = stage(0.18, -0.4);
  for (const side of [-1, 1]) {
    const page = put(turn, [side * 104, -52, -26], [0, side * -0.25, side * -0.16]);
    sheet(pen, page, 72, 104, 4);
  }
  const [w, h] = [70, 46];
  pen.solid(turn, box(w * 2, h * 2, 10));
  const z = 5.6;
  pen.stroke(turn, [
    [-w, h, z],
    [0, -6, z],
    [w, h, z],
  ]);
  for (const s of [-1, 1])
    pen.stroke(turn, [
      [s * w, -h, z],
      [s * 16, 6, z],
    ]);
  const seal = put(turn, [0, -4, z]);
  pen.solid(
    seal,
    new THREE.CylinderGeometry(19, 21, 9, 60).rotateX(Math.PI / 2).translate(0, 0, 4.5),
    REDROUND
  );
  pen.stroke(seal, circle(0, 0, 11, 9.6), true);
  return scene;
}

function mindMap(pen: Pen) {
  const { scene, turn } = stage(0.34, -0.42);
  pen.solid(turn, box(214, 156, 10));
  const z = 5.6;
  const at: [number, number][] = [
    [-62, 40],
    [58, 44],
    [-66, -42],
    [62, -44],
  ];
  for (const [x, y] of at) {
    const s = Math.sign(x);
    pen.stroke(turn, [
      [0, 0, z],
      [x, y, z],
    ]);
    pen.stroke(turn, [
      [x, y, z],
      [x + s * 28, y, z],
    ]);
    pen.stroke(turn, [
      [x, y, z],
      [x, y + Math.sign(y) * 22, z],
    ]);
    pen.solid(turn, new THREE.SphereGeometry(8.5, 28, 20).translate(x, y, z + 10), ROUND);
  }
  pen.solid(turn, new THREE.SphereGeometry(16, 40, 28).translate(0, 0, z + 19), REDROUND);
  for (let x = -90; x <= 90; x += 22.5)
    pen.solid(
      turn,
      new THREE.TorusGeometry(8, 1.9, 12, 26).rotateY(Math.PI / 2).translate(x, 78, 0),
      ROUND
    );
  const pencil = put(turn, [100, -74, 26], [0.1, 0.2, -0.62]);
  pen.solid(pencil, new THREE.CylinderGeometry(8.5, 8.5, 92, 6).translate(0, 66, 0));
  pen.solid(pencil, new THREE.CylinderGeometry(8.5, 2.6, 15, 6).translate(0, 12.5, 0));
  pen.solid(pencil, new THREE.CylinderGeometry(2.6, 0.4, 5, 6).translate(0, 2.5, 0), {
    tone: "ink",
  });
  pen.solid(pencil, rod(8, 10, 0, 112, 0), ROUND);
  return scene;
}

/** Five feathers, five eyes. The parts are handed back: on the page they look around. */
export function peacock(pen: Pen) {
  const { scene, turn } = stage(0, 0);
  const feathers = [-58, 58, -29, 29, 0].map((deg) => {
    const fan = put(turn, [0, 0, -Math.abs(deg) * 0.35], [0, 0, (-deg * Math.PI) / 180]);
    const f = put(fan, [0, 0, 0]);
    pen.solid(f, rod(2.6, 98, 0, 0, 0), ROUND);
    for (const y of [50, 70])
      for (const s of [-1, 1])
        pen.stroke(f, [
          [0, y, 1],
          [s * 14, y + 14, 1],
        ]);
    pen.solid(f, plate(featherEye(0.27, 95), 10, 40).translate(0, 0, -5));
    pen.solid(f, plate(featherEye(0.145, 113), 4, 36).translate(0, 0, 5));
    const pupil = put(f, [0, 134.5, 18]);
    pen.solid(pupil, new THREE.SphereGeometry(6.4, 28, 20).scale(1, 1, 0.6), {
      tone: deg === 0 ? "red" : "ink",
      round: true,
    });
    return { fan, pupil, angle: (-deg * Math.PI) / 180 };
  });
  return { scene, turn, feathers };
}

function looseThread(pen: Pen) {
  const { scene, turn } = stage(0.22, -0.2);
  ground(pen, scene, 190, -10);
  pen.solid(
    turn,
    new THREE.CylinderGeometry(3.4, 3.4, 22, 20).rotateX(Math.PI / 2).translate(-140, 128, 0),
    ROUND
  );
  pen.solid(
    turn,
    new THREE.CylinderGeometry(9, 9, 4, 30).rotateX(Math.PI / 2).translate(-140, 128, 12),
    ROUND
  );
  pen.solid(
    turn,
    tube(
      [
        [-140, 122, 4],
        [-116, 104, 4],
        [-88, 62, 0],
        [-48, 38, -4],
        [-6, 52, 0],
        [30, 92, 6],
        [66, 100, 12],
        [82, 78, 16],
        [66, 58, 12],
        [50, 72, 2],
        [66, 90, -8],
        [94, 78, -8],
        [116, 56, 0],
      ],
      4.6,
      220
    ),
    ROUND
  );
  for (const [x, y] of [
    [138, 50],
    [132, 38],
    [120, 34],
  ])
    pen.stroke(turn, [
      [116, 56, 0],
      [(116 + x) / 2 + 3, (56 + y) / 2 + 3, 0],
      [x, y, 0],
    ]);
  const knot = put(turn, [146, 11, 24], [0, -0.5, 0]);
  pen.solid(knot, box(28, 22, 22), RED);
  return scene;
}

/** Every cover by its folder under public/images, drawn by `pnpm covers`. */
export const COVERS: Record<string, (pen: Pen) => THREE.Object3D> = {
  "blog/2022-retrospective": timeCapsule,
  "blog/2023-retrospective": yearChecklist,
  "blog/2025-retrospective-2026-outlook": compass,
  "blog/2026-retrospective": tableForTwo,
  "blog/ai-agent-sessions-data-store": openDrawer,
  "blog/ai-will-not-secure-your-codebase": buriedKey,
  "blog/crypto-shredding-agent-sessions": brokenKey,
  "blog/delete-docker-image-from-private-registry": liftedContainer,
  "blog/git-hooks-gitkraken-client-husky-nvm": caughtCommit,
  "blog/git-visibility-git-mastery": straightLines,
  "blog/i-built-a-tool-i-dont-use": unusedTool,
  "blog/i-rebuilt-my-site-twice": secondSite,
  "blog/introducing-argus": (pen) => peacock(pen).scene,
  "blog/level-up-your-rdbms-productivity-in-go": risingRows,
  "blog/securing-secrets-in-the-gitops-era": sealedLetter,
  "blog/stop-prompting-start-thinking": mindMap,
  "blog/two-doors-out-of-your-agent": twoDoors,
  "pages/not-found": looseThread,
};
