// Draws every cover from its scene (src/drawings/covers.ts) into
// public/images/<blog|pages>/<slug>/cover.svg. A cover is never edited by hand:
// change the scene and run `pnpm covers`, which also writes the night twin
// and the PNG.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { coverSvg } from "../src/drawings/cover-svg";
import { COVERS } from "../src/drawings/covers";

for (const [name, scene] of Object.entries(COVERS)) {
  const dir = join(process.cwd(), "public/images", name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "cover.svg"), coverSvg(scene));
}
console.log(`covers:draw wrote ${Object.keys(COVERS).length} covers`);
