// The things on the /about shelves, each about 90 units wide and tall, standing
// on y = 0. None is red: red is the one the reader picks up.
import { circle, type P3, type Pen } from "@davideimola/brand/objects";
import * as THREE from "three";
import { box, featherEye, frame, plate, put, ROUND, rod } from "./shapes";

type Build = (pen: Pen, g: THREE.Group) => void;

const cyl = (r1: number, r2: number, h: number, n = 40) => new THREE.CylinderGeometry(r1, r2, h, n);

const laptop: Build = (pen, g) => {
  pen.solid(g, box(92, 5, 58, 0, 2.5, 4));
  for (const z of [-8, 0, 8])
    pen.stroke(g, [
      [-34, 5.4, z],
      [34, 5.4, z],
    ]);
  const lid = new THREE.Group();
  lid.position.set(0, 5, -25);
  lid.rotation.x = -0.28;
  pen.solid(lid, box(92, 62, 4, 0, 31, 0));
  const z = 2.4;
  pen.stroke(
    lid,
    [
      [-40, 6, z],
      [40, 6, z],
      [40, 56, z],
      [-40, 56, z],
    ],
    true
  );
  pen.stroke(lid, [
    [-30, 46, z],
    [-23, 40, z],
    [-30, 34, z],
  ]);
  for (const [x1, x2, y] of [
    [-14, 26, 40],
    [-30, 10, 24],
    [-30, 22, 15],
  ])
    pen.stroke(lid, [
      [x1, y, z],
      [x2, y, z],
    ]);
  g.add(lid);
};

const microphone: Build = (pen, g) => {
  pen.solid(g, cyl(24, 26, 6).translate(0, 3, 0), { round: true });
  pen.solid(g, cyl(2.2, 2.2, 40, 16).translate(0, 26, 0), { round: true });
  const head = new THREE.Group();
  head.position.set(0, 46, 0);
  head.rotation.z = -0.5;
  pen.solid(head, cyl(10, 6.5, 34).translate(0, 6, 0), { round: true });
  pen.solid(head, new THREE.SphereGeometry(15, 32, 24).translate(0, 34, 0), { round: true });
  for (const y of [29, 39]) {
    const r = Math.sqrt(15.4 ** 2 - (y - 34) ** 2);
    pen.stroke(
      head,
      circle(0, 0, r).map(([a, b]) => [a, y, b] as P3),
      true
    );
  }
  g.add(head);
};

const meeple = () => {
  const s = new THREE.Shape();
  s.moveTo(-22, 0);
  s.lineTo(-7, 0);
  s.quadraticCurveTo(0, 18, 7, 0);
  s.lineTo(22, 0);
  s.quadraticCurveTo(21, 14, 12, 25);
  s.bezierCurveTo(24, 27, 29, 31, 28, 36);
  s.bezierCurveTo(26, 42, 14, 42, 8, 43);
  s.bezierCurveTo(13, 50, 10, 60, 0, 60);
  s.bezierCurveTo(-10, 60, -13, 50, -8, 43);
  s.bezierCurveTo(-14, 42, -26, 42, -28, 36);
  s.bezierCurveTo(-29, 31, -24, 27, -12, 25);
  s.quadraticCurveTo(-21, 14, -22, 0);
  return new THREE.ExtrudeGeometry(s, { depth: 14, bevelEnabled: false, curveSegments: 14 });
};
const community: Build = (pen, g) => {
  for (const [x, z, k] of [
    [-22, -20, 0.95],
    [24, -14, 0.85],
    [0, 12, 1],
  ])
    pen.solid(g, meeple().translate(0, 0, -7).scale(k, k, k).translate(x, 0, z));
};

const football: Build = (pen, g) => {
  const R = 36;
  const ico = new THREE.IcosahedronGeometry(1, 0).getAttribute("position");
  const v: THREE.Vector3[] = [];
  for (let i = 0; i < ico.count; i++) {
    const p = new THREE.Vector3().fromBufferAttribute(ico, i);
    if (!v.some((q) => q.distanceTo(p) < 1e-3)) v.push(p);
  }
  const near = (a: THREE.Vector3, b: THREE.Vector3) => a !== b && a.distanceTo(b) < 1.1;
  const third = (a: THREE.Vector3, b: THREE.Vector3) => a.clone().lerp(b, 0.34);
  const on = (p: THREE.Vector3, r: number): P3 => {
    const q = p.clone().setLength(r);
    return [q.x, q.y + R, q.z];
  };
  const arc = (a: THREE.Vector3, b: THREE.Vector3) =>
    pen.stroke(
      g,
      Array.from({ length: 6 }, (_, i) => on(a.clone().lerp(b, i / 5), R + 0.3))
    );
  pen.solid(g, new THREE.SphereGeometry(R, 40, 30).translate(0, R, 0), { round: true });
  const tris: number[] = [];
  v.forEach((a, i) => {
    const around = v.filter((b) => near(a, b));
    for (const b of around) {
      if (v.indexOf(b) > i) arc(third(a, b), third(b, a));
      for (const c of around) {
        if (v.indexOf(c) <= v.indexOf(b) || !near(b, c)) continue;
        const [p, q] = [third(a, b), third(a, c)];
        arc(p, q);
        // A patch that follows the ball: each triangle cut into 16.
        const at = (s: number, t: number) =>
          on(
            a
              .clone()
              .multiplyScalar(1 - s - t)
              .addScaledVector(p, s)
              .addScaledVector(q, t),
            R + 0.5
          );
        for (let s = 0; s < 4; s++)
          for (let t = 0; t < 4 - s; t++) {
            tris.push(...at(s / 4, t / 4), ...at((s + 1) / 4, t / 4), ...at(s / 4, (t + 1) / 4));
            if (s + t < 3)
              tris.push(
                ...at((s + 1) / 4, t / 4),
                ...at((s + 1) / 4, (t + 1) / 4),
                ...at(s / 4, (t + 1) / 4)
              );
          }
      }
    }
  });
  const patch = new THREE.BufferGeometry();
  patch.setAttribute("position", new THREE.Float32BufferAttribute(tris, 3));
  const patches = pen.solid(g, patch, { tone: "ink" });
  // Its own creases are inside the ink.
  patches.children.slice(1).forEach((c) => {
    patches.remove(c);
  });
};

const kettle: Build = (pen, g) => {
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const from = new THREE.Vector3(Math.cos(a) * 18, 44, Math.sin(a) * 18);
    const to = new THREE.Vector3(Math.cos(a) * 32, 0, Math.sin(a) * 32);
    const leg = cyl(2, 2, from.distanceTo(to), 12);
    leg.applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        from.clone().sub(to).normalize()
      )
    );
    leg.translate((from.x + to.x) / 2, 22, (from.z + to.z) / 2);
    pen.solid(g, leg, { round: true });
  }
  const bowl = new THREE.SphereGeometry(37, 44, 30).scale(1, 0.78, 1);
  bowl.computeVertexNormals();
  pen.solid(g, bowl.translate(0, 56, 0), { round: true });
  pen.stroke(
    g,
    circle(0, 0, 37.5).map(([a, b]) => [a, 57, b] as P3),
    true
  );
  pen.solid(g, new THREE.TorusGeometry(8, 1.8, 10, 20, Math.PI).translate(0, 84, 0), {
    round: true,
  });
};

const controller: Build = (pen, g) => {
  const s = new THREE.Shape();
  s.moveTo(-20, 52);
  s.lineTo(20, 52);
  s.bezierCurveTo(38, 54, 45, 36, 47, 14);
  s.bezierCurveTo(47, -4, 32, -3, 26, 9);
  s.quadraticCurveTo(21, 20, 13, 20);
  s.lineTo(-13, 20);
  s.quadraticCurveTo(-21, 20, -26, 9);
  s.bezierCurveTo(-32, -3, -47, -4, -47, 14);
  s.bezierCurveTo(-45, 36, -38, 54, -20, 52);
  const pad = new THREE.Group();
  pad.rotation.x = -0.3;
  pad.position.y = 1;
  pen.solid(
    pad,
    new THREE.ExtrudeGeometry(s, { depth: 14, bevelEnabled: false, curveSegments: 16 }).translate(
      0,
      0,
      -7
    )
  );
  const z = 7.4;
  pen.stroke(pad, [
    [-33, 39, z],
    [-19, 39, z],
  ]);
  pen.stroke(pad, [
    [-26, 46, z],
    [-26, 32, z],
  ]);
  for (const [x, y] of [
    [26, 45],
    [26, 33],
    [20, 39],
    [32, 39],
  ])
    pen.stroke(pad, circle(x, y, 1.6, z, 1.6, 10), true);
  for (const x of [-10, 10]) pen.stroke(pad, circle(x, 29, 5.5, z), true);
  g.add(pad);
};

const cards: Build = (pen, g) => {
  [-0.3, 0, 0.3].forEach((lean, i) => {
    const c = new THREE.Group();
    c.position.set((i - 1) * 9, 3, i * 5 - 5);
    c.rotation.z = -lean;
    pen.solid(c, box(46, 66, 1.6, 0, 34, 0));
    const z = 1.2;
    pen.stroke(
      c,
      [
        [-18, 30, z],
        [18, 30, z],
        [18, 61, z],
        [-18, 61, z],
      ],
      true
    );
    pen.stroke(
      c,
      Array.from({ length: 10 }, (_, k) => {
        const a = Math.PI / 2 + (k * Math.PI) / 5;
        const r = k % 2 ? 4.5 : 11;
        return [Math.cos(a) * r, 45 + Math.sin(a) * r, z] as P3;
      }),
      true
    );
    pen.stroke(c, [
      [-18, 20, z],
      [18, 20, z],
    ]);
    pen.stroke(c, [
      [-18, 11, z],
      [6, 11, z],
    ]);
    g.add(c);
  });
};

const d20: Build = (pen, g) => {
  const R = 40;
  const geo = new THREE.IcosahedronGeometry(R, 0);
  const pos = geo.getAttribute("position");
  const [a, b, c] = [0, 1, 2].map((i) => new THREE.Vector3().fromBufferAttribute(pos, i));
  const normal = a.clone().add(b).add(c).normalize();
  geo.applyQuaternion(
    new THREE.Quaternion().setFromUnitVectors(normal, new THREE.Vector3(0, 0, 1))
  );
  const tip = new THREE.Vector3().fromBufferAttribute(pos, 0);
  geo.rotateZ(Math.PI / 2 - Math.atan2(tip.y, tip.x));
  geo.computeBoundingBox();
  const up = -(geo.boundingBox?.min.y ?? -R);
  pen.solid(g, geo.translate(0, up, 0));
  const z = R * 0.7947 + 0.6;
  pen.stroke(g, [
    [-10, up + 3, z],
    [-8, up + 6, z],
    [-4, up + 6, z],
    [-2, up + 3, z],
    [-10, up - 8, z],
    [-1, up - 8, z],
  ]);
  pen.stroke(g, circle(7, up - 1, 4.2, z, 7), true);
};

// Rolled the way it is carried: a disc on its edge, the end lying on the shelf.
const belt: Build = (pen, g) => {
  const R = 29;
  pen.solid(
    g,
    cyl(R, R, 22, 56)
      .rotateX(Math.PI / 2)
      .translate(-8, R, 0),
    { round: true }
  );
  pen.solid(g, box(52, 4, 22, 20, 2, 0));
  const spiral: P3[] = Array.from({ length: 150 }, (_, i) => {
    const t = i / 149;
    const a = -Math.PI / 2 - t * Math.PI * 2 * 3.6;
    const r = R * (1 - t * 0.86);
    return [-8 + Math.cos(a) * r, R + Math.sin(a) * r, 11.5];
  });
  pen.stroke(g, spiral);
};

const headphones: Build = (pen, g) => {
  pen.solid(g, new THREE.TorusGeometry(32, 3.6, 14, 48, Math.PI).translate(0, 42, 0), {
    round: true,
  });
  for (const side of [-1, 1]) {
    pen.solid(g, cyl(3, 3, 16, 14).translate(side * 32, 36, 0), { round: true });
    const cup = cyl(20, 20, 9).rotateZ(Math.PI / 2);
    pen.solid(g, cup.translate(side * 33, 21, 0), { round: true });
    const cushion = cyl(16, 16, 7).rotateZ(Math.PI / 2);
    pen.solid(g, cushion.translate(side * 25, 21, 0), { round: true });
  }
};

const torii: Build = (pen, g) => {
  for (const side of [-1, 1]) {
    const pillar = cyl(3.8, 4.6, 74, 24);
    pillar.rotateZ(side * 0.05);
    pen.solid(g, pillar.translate(side * 29, 37, 0), { round: true });
    pen.solid(g, cyl(6.5, 6.5, 5, 24).translate(side * 31, 2.5, 0), { round: true });
  }
  pen.solid(g, box(76, 5.5, 6, 0, 56, 0));
  pen.solid(g, box(6, 14, 4, 0, 65, 0));
  const s = new THREE.Shape();
  s.moveTo(-42, 74);
  s.quadraticCurveTo(0, 70, 42, 74);
  s.lineTo(48, 86);
  s.quadraticCurveTo(0, 77, -48, 86);
  s.closePath();
  pen.solid(
    g,
    new THREE.ExtrudeGeometry(s, { depth: 12, bevelEnabled: false, curveSegments: 14 }).translate(
      0,
      0,
      -6
    )
  );
};

const clapper: Build = (pen, g) => {
  const board = new THREE.Group();
  board.rotation.x = -0.12;
  pen.solid(board, box(80, 48, 5, 0, 24, 0));
  const z = 2.9;
  pen.stroke(board, [
    [-40, 30, z],
    [40, 30, z],
  ]);
  pen.stroke(board, [
    [-40, 15, z],
    [40, 15, z],
  ]);
  pen.stroke(board, [
    [-8, 30, z],
    [-8, 15, z],
  ]);
  const stripes = (into: THREE.Group, y: number, lean: number) => {
    for (let x = -30; x <= 24; x += 18) {
      const s = new THREE.Shape();
      s.moveTo(x, y);
      s.lineTo(x + 9, y);
      s.lineTo(x + 9 + lean, y + 10);
      s.lineTo(x + lean, y + 10);
      s.closePath();
      pen.solid(into, new THREE.ShapeGeometry(s).translate(0, 0, z), { tone: "ink" });
    }
  };
  pen.solid(board, box(80, 10, 5, 0, 53, 0));
  stripes(board, 48, 6);
  const arm = new THREE.Group();
  arm.position.set(-40, 58.5, 0);
  arm.rotation.z = 0.32;
  const inner = new THREE.Group();
  inner.position.set(40, 0, 0);
  pen.solid(inner, box(80, 10, 5, 0, 5, 0));
  stripes(inner, 0, -6);
  arm.add(inner);
  board.add(arm);
  g.add(board);
};

/** An open comic standing on its edges: panels, a balloon, a burst. */
const comic: Build = (pen, g) => {
  const z = 2.4;
  for (const side of [-1, 1]) {
    const page = put(g, [0, 0, -14], [0, -side * 0.42, 0]);
    pen.solid(page, box(46, 70, 4, side * 23, 35, 0));
    const panel = (x: number, y: number, w: number, h: number) =>
      pen.stroke(page, frame(side > 0 ? x : x - 46, y, w, h, z), true);
    if (side < 0) {
      panel(5, 38, 36, 27);
      panel(5, 5, 16, 28);
      panel(25, 5, 16, 28);
      pen.stroke(page, circle(-22, 53, 11, z, 6.5), true);
      pen.stroke(page, [
        [-20, 46.5, z],
        [-13, 41, z],
        [-14, 48, z],
      ]);
    } else {
      panel(5, 5, 36, 38);
      panel(5, 48, 36, 17);
      pen.stroke(
        page,
        Array.from({ length: 16 }, (_, k) => {
          const a = (k * Math.PI) / 8;
          const r = k % 2 ? 7 : 14;
          return [23 + Math.cos(a) * r, 24 + Math.sin(a) * r, z] as P3;
        }),
        true
      );
    }
  }
};

const lathe = (points: [number, number][]) =>
  new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    44
  );

const wine: Build = (pen, g) => {
  const bottle = put(g, [-17, 0, -6]);
  pen.solid(bottle, cyl(13, 13, 48).translate(0, 24, 0), ROUND);
  pen.solid(
    bottle,
    lathe([
      [13, 48],
      [12.4, 53],
      [9.5, 58],
      [6, 62],
      [4.6, 67],
      [4.6, 72],
    ]),
    ROUND
  );
  pen.solid(bottle, cyl(5.2, 5.2, 18).translate(0, 79, 0), { tone: "ink", round: true });
  for (const y of [14, 36])
    pen.stroke(
      bottle,
      circle(0, 0, 13.3).map(([a, b]) => [a, y, b] as P3),
      true
    );
  const glass = put(g, [20, 0, 10]);
  pen.solid(glass, cyl(12, 12, 1.6).translate(0, 0.8, 0), ROUND);
  pen.solid(glass, cyl(1.4, 1.4, 24, 16).translate(0, 13, 0), ROUND);
  pen.solid(
    glass,
    lathe([
      [1.4, 24],
      [8, 27],
      [12.5, 33],
      [13.5, 40],
      [12.6, 48],
      [10.6, 56],
    ]),
    ROUND
  );
  for (const [y, r] of [
    [40, 13.8],
    [56, 10.6],
  ])
    pen.stroke(
      glass,
      circle(0, 0, r).map(([a, b]) => [a, y, b] as P3),
      true
    );
};

const television: Build = (pen, g) => {
  for (const side of [-1, 1]) {
    const foot = put(g, [side * 26, 0, 0], [0, 0, side * 0.18]);
    pen.solid(foot, cyl(2.6, 1.8, 14, 14).translate(0, 7, 0), ROUND);
    const aerial = put(g, [0, 62, 0], [0, 0, -side * 0.6]);
    pen.solid(aerial, rod(1.1, 30), ROUND);
    pen.solid(aerial, new THREE.SphereGeometry(2.4, 16, 12).translate(0, 31, 0), ROUND);
  }
  pen.solid(g, box(84, 52, 34, 0, 38, 0));
  const z = 17.6;
  const [x1, x2, y1, y2, r] = [-36, 18, 18, 58, 8];
  const corner = (x: number, y: number, from: number) =>
    Array.from({ length: 7 }, (_, i) => {
      const a = from + (i / 6) * (Math.PI / 2);
      return [x + Math.cos(a) * r, y + Math.sin(a) * r, z] as P3;
    });
  pen.stroke(
    g,
    [
      ...corner(x2 - r, y2 - r, 0),
      ...corner(x1 + r, y2 - r, Math.PI / 2),
      ...corner(x1 + r, y1 + r, Math.PI),
      ...corner(x2 - r, y1 + r, Math.PI * 1.5),
    ],
    true
  );
  for (const y of [52, 39]) pen.stroke(g, circle(30, y, 4.6, z), true);
  for (const y of [28, 23, 18])
    pen.stroke(g, [
      [25, y, z],
      [35, y, z],
    ]);
};

const containers: Build = (pen, g) => {
  for (const [x, y] of [
    [0, 0],
    [8, 33],
  ]) {
    pen.solid(g, box(78, 32, 36, x, y + 16, 0));
    for (const rib of [-24, -8, 8, 24])
      pen.stroke(g, [
        [x + rib, y + 8, 18.5],
        [x + rib, y + 24, 18.5],
      ]);
  }
};

/** One feather of the Argus cover. */
const feather: Build = (pen, g) => {
  const leaning = put(g, [-6, -9, 0], [0, 0, -0.12]);
  pen.solid(leaning, rod(2, 42), ROUND);
  for (const y of [14, 26])
    for (const side of [-1, 1])
      pen.stroke(leaning, [
        [0, y, 1],
        [side * 11, y + 11, 1],
      ]);
  pen.solid(leaning, plate(featherEye(0.215, 36), 8, 40).translate(0, 0, -4));
  pen.solid(leaning, plate(featherEye(0.115, 49), 3, 36).translate(0, 0, 4));
  pen.solid(leaning, new THREE.SphereGeometry(5.4, 28, 20).scale(1, 1, 0.6).translate(0, 66, 14), {
    tone: "ink",
    round: true,
  });
};

const notebook: Build = (pen, g) => {
  const pad = put(g, [-8, 2, 0], [-0.24, 0, 0]);
  pen.solid(pad, box(60, 76, 7, 0, 38, 0));
  for (const [y, w] of [
    [56, 40],
    [45, 40],
    [34, 40],
    [23, 24],
  ])
    pen.stroke(pad, [
      [-20, y, 4],
      [-20 + w, y, 4],
    ]);
  for (let x = -24; x <= 24; x += 12)
    pen.solid(
      pad,
      new THREE.TorusGeometry(4.5, 1.3, 12, 24).rotateY(Math.PI / 2).translate(x, 76, 0),
      ROUND
    );
  const pencil = put(g, [32, 0, 16], [-0.18, 0, 0.16]);
  pen.solid(pencil, cyl(5, 5, 54, 6).translate(0, 39, 0));
  pen.solid(pencil, cyl(5, 0.6, 12, 6).translate(0, 6, 0));
};

/** Each thing with the angle it rests at. */
export const THINGS = {
  laptop: { build: laptop, yaw: 0.42 },
  microphone: { build: microphone, yaw: 0.2 },
  community: { build: community, yaw: 0.3 },
  containers: { build: containers, yaw: -0.5 },
  feather: { build: feather, yaw: 0.3 },
  notebook: { build: notebook, yaw: 0.36 },
  football: { build: football, yaw: 0.35 },
  kettle: { build: kettle, yaw: 0.2 },
  controller: { build: controller, yaw: -0.38 },
  cards: { build: cards, yaw: 0.35 },
  d20: { build: d20, yaw: -0.22 },
  belt: { build: belt, yaw: -0.45 },
  headphones: { build: headphones, yaw: 0.6 },
  torii: { build: torii, yaw: -0.42 },
  clapper: { build: clapper, yaw: 0.36 },
  comic: { build: comic, yaw: 0.12 },
  wine: { build: wine, yaw: 0.2 },
  television: { build: television, yaw: -0.36 },
} satisfies Record<string, { build: Build; yaw: number }>;
export type ThingName = keyof typeof THINGS;
