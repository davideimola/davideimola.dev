// How a drawing is made, for the colophon: the same thing twice, first every
// line it is built from, then the ones the pen keeps. The lines of the first
// are one path, in the frame of the second, so the two can be laid side by side.
import { createSvgPen, type Drawing, drawSvg } from "@davideimola/brand/objects";
import * as THREE from "three";
import { put, stage } from "./shapes";
import { THINGS } from "./things";

export const STEP = { width: 250, height: 240 };
const [X, Y, SCALE] = [STEP.width / 2 + 5, STEP.height - 34, 2.4];

const n1 = (n: number) => String(Math.round(n * 10) / 10);

/** Every edge between two faces, the hidden ones too, as one SVG path. */
function everyLine(root: THREE.Object3D): string {
  root.updateMatrixWorld(true);
  const seen = new Set<string>();
  const p = new THREE.Vector3();
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    // One degree: enough to drop the diagonal that splits a flat face in two.
    const edges = new THREE.EdgesGeometry(o.geometry, 1).getAttribute("position");
    const at = (i: number) => {
      p.fromBufferAttribute(edges, i).applyMatrix4(o.matrixWorld);
      return `${n1(X + p.x * SCALE)} ${n1(Y - p.y * SCALE)}`;
    };
    for (let i = 0; i < edges.count; i += 2) {
      const [a, b] = [at(i), at(i + 1)].sort();
      if (a !== b) seen.add(`M${a}L${b}`);
    }
  });
  return [...seen].join("");
}

export function drawSteps(): { built: string; drawn: Drawing } {
  const { scene, turn } = stage(0.3, -0.5);
  THINGS.headphones.build(createSvgPen(), put(turn, [0, 0, 0]));
  return { built: everyLine(scene), drawn: drawSvg(scene, { scale: SCALE, x: X, y: Y }) };
}
