// Writes the PNG render of every blog cover: public/images/blog/<slug>/cover.svg
// becomes cover.png next to it, 1600x900. The page shows the SVG; the PNG is for
// whoever cannot (rasterCover in src/lib/covers.ts): dev.to's Syndicated copy,
// JSON-LD, the Markdown for LLMs.
// Run after drawing or editing a cover: `pnpm covers:png`.

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const ROOT = join(process.cwd(), "public/images/blog");
let written = 0;

for (const slug of readdirSync(ROOT)) {
  const svg = join(ROOT, slug, "cover.svg");
  if (!existsSync(svg)) continue;
  const png = new Resvg(readFileSync(svg, "utf8"), { fitTo: { mode: "width", value: 1600 } });
  writeFileSync(join(ROOT, slug, "cover.png"), png.render().asPng());
  written++;
}

console.log(`covers:png wrote ${written} cover renders`);
