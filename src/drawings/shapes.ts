// The pieces every drawing is made of, in the scene's own units. A scene is
// called with a pen (@davideimola/brand/objects): the SVG one writes it down,
// the live one shows it on a canvas.
import type { P3, Pen } from "@davideimola/brand/objects";
import * as THREE from "three";

export const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0) =>
  new THREE.BoxGeometry(w, h, d).translate(x, y, z);
export const rod = (r: number, h: number, x = 0, y = 0, z = 0, top = r) =>
  new THREE.CylinderGeometry(top, r, h, 36).translate(x, y + h / 2, z);

export const RED = { tone: "red" } as const;
export const ROUND = { round: true } as const;
export const REDROUND = { tone: "red", round: true } as const;

export function stage(tilt: number, yaw: number) {
  const scene = new THREE.Group();
  scene.rotation.x = tilt;
  const turn = new THREE.Group();
  turn.rotation.y = yaw;
  scene.add(turn);
  return { scene, turn };
}
export function put(parent: THREE.Object3D, at: P3, turn: P3 = [0, 0, 0]) {
  const g = new THREE.Group();
  g.position.set(...at);
  g.rotation.set(...turn);
  parent.add(g);
  return g;
}
export const ground = (pen: Pen, scene: THREE.Group, w: number, z = -30) =>
  pen.stroke(scene, [
    [-w, 0, z],
    [w, 0, z],
  ]);
export const frame = (x: number, y: number, w: number, h: number, z: number): P3[] => [
  [x, y, z],
  [x + w, y, z],
  [x + w, y + h, z],
  [x, y + h, z],
];
export const plate = (shape: THREE.Shape, depth: number, curveSegments = 24) =>
  new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments });
export const poly = (points: [number, number][]) =>
  new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
export const tube = (points: P3[], r: number, n = 80) =>
  new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(...p)),
      false,
      "catmullrom",
      0.5
    ),
    n,
    r,
    18
  );
export function dashed(pen: Pen, into: THREE.Object3D, points: P3[], on = 5, off = 7) {
  const p = points.map((q) => new THREE.Vector3(...q));
  for (let i = 1; i < p.length; i++) {
    const n = Math.max(1, Math.round(p[i].distanceTo(p[i - 1]) / (on + off)));
    for (let k = 0; k < n; k++)
      pen.stroke(into, [
        p[i - 1]
          .clone()
          .lerp(p[i], k / n)
          .toArray() as P3,
        p[i - 1]
          .clone()
          .lerp(p[i], (k + on / (on + off)) / n)
          .toArray() as P3,
      ]);
  }
}

/** The eye of a peacock's feather, `k` its size, its point at height `low`. */
export function featherEye(k: number, low: number) {
  const s = new THREE.Shape();
  const y = (v: number) => low + (v - 380) * k;
  s.moveTo(0, y(380));
  s.bezierCurveTo(-90 * k, y(420), -118 * k, y(520), -100 * k, y(580));
  s.bezierCurveTo(-80 * k, y(660), 80 * k, y(660), 100 * k, y(580));
  s.bezierCurveTo(118 * k, y(520), 90 * k, y(420), 0, y(380));
  return s;
}
