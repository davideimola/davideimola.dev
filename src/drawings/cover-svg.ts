import { createSvgPen, drawCover, type Pen, toSvg } from "@davideimola/brand/objects";
import tokens from "@davideimola/brand/tokens.json";
import type * as THREE from "three";

const { paper, ink, akane } = tokens.color.palette;

/** A scene as the cover file the site ships, in the brand's three colours. */
export const coverSvg = (scene: (pen: Pen) => THREE.Object3D) =>
  toSvg(drawCover(scene(createSvgPen())), { paper, ink, red: akane });
