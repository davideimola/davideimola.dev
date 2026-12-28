import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getAllProjects } from "../lib/content";
import { coverSvg } from "./cover-svg";
import { COVERS } from "./covers";
import { drawFolder, FOLDER } from "./folder";
import { drawLetter, LETTER } from "./letter";
import { drawProject, PROJECT_BOX } from "./project-things";
import { drawRoom, ROOM, seats } from "./room";
import { drawShelf } from "./shelf-layout";
import { drawSteps, STEP } from "./steps";
import { THINGS, type ThingName } from "./things";

const IMAGES = join(process.cwd(), "public/images");
// Two lines of equal length may come out in either order, depending on how the
// processor rounds: the same drawing, so the order is not compared.
const pieces = (svg: string) => svg.split(/(?=<)/).sort();
const xs = (d: string) =>
  [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => m.slice(1).map(Number));

describe("covers", () => {
  for (const [name, scene] of Object.entries(COVERS)) {
    const svg = coverSvg(scene);

    it(`${name}: the file is what its scene draws`, () => {
      const file = readFileSync(join(IMAGES, name, "cover.svg"), "utf8");
      expect(pieces(file).join("") === pieces(svg).join(""), "run pnpm covers").toBe(true);
    });

    // dev.to crops the PNG to 1000x420: the middle 672 of the 900 rows.
    it(`${name}: keeps the drawing in the rows dev.to keeps`, () => {
      const rows = [...svg.matchAll(/ d="([^"]+)"/g)].flatMap((m) => xs(m[1]).map((p) => p[1]));
      expect(Math.min(...rows)).toBeGreaterThanOrEqual(114);
      expect(Math.max(...rows)).toBeLessThanOrEqual(786);
    });
  }

  it("has a scene for every SVG cover", () => {
    const files = readdirSync(join(IMAGES, "blog"))
      .filter((slug) => existsSync(join(IMAGES, "blog", slug, "cover.svg")))
      .map((slug) => `blog/${slug}`);
    expect(Object.keys(COVERS)).toEqual(expect.arrayContaining(files));
  });
});

describe("shelf things", () => {
  const names = Object.keys(THINGS) as ThingName[];
  const drawings = drawShelf(names);

  it("draws every thing, none of them red: red is the one picked up", () => {
    drawings.forEach((d, i) => {
      expect(d.strokes.length, names[i]).toBeGreaterThan(0);
      expect(
        [...d.strokes, ...d.fills].some((s) => s.tone === "red"),
        names[i]
      ).toBe(false);
    });
  });
});

describe("project things", () => {
  const listed = getAllProjects().filter(
    (p) => p.status !== "archived" && !p.flagship && ["open", "personal"].includes(p.group ?? "")
  );

  for (const { slug } of listed)
    it(`${slug}: has a drawing, inside its box and not red`, () => {
      const drawing = drawProject(slug);
      const lines = [...(drawing?.strokes ?? []), ...(drawing?.fills ?? [])];
      expect(lines.length).toBeGreaterThan(0);
      expect(lines.some((l) => l.tone === "red")).toBe(false);
      const at = lines.flatMap((l) => xs(l.d).flat());
      expect(Math.min(...at)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...at)).toBeLessThanOrEqual(PROJECT_BOX);
    });
});

describe("the room on /sharing", () => {
  for (const n of [1, 12, 13, 30, 70])
    it(`seats ${n} and stays in its box`, () => {
      expect(new Set(seats(n).map(String)).size).toBe(n);
      const at = drawRoom(n).strokes.flatMap((l) => xs(l.d));
      const [x, y] = [at.map((p) => p[0]), at.map((p) => p[1])];
      expect(Math.min(...x)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...x)).toBeLessThanOrEqual(ROOM.width);
      expect(Math.min(...y)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...y)).toBeLessThanOrEqual(ROOM.height);
    });
});

describe("the letter", () => {
  for (const sealed of [undefined, "ink", "red"] as const)
    it(`${sealed ?? "not"} sealed: stays in its box, red only on the seal`, () => {
      const { strokes, fills } = drawLetter(sealed);
      expect([...strokes, ...fills].some((l) => l.tone === "red")).toBe(sealed === "red");
      const at = strokes.flatMap((l) => xs(l.d));
      const [x, y] = [at.map((p) => p[0]), at.map((p) => p[1])];
      expect(Math.min(...x, ...y)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...x)).toBeLessThanOrEqual(LETTER.width);
      expect(Math.max(...y)).toBeLessThanOrEqual(LETTER.height);
    });
});

it("the folder on /skills stays in its box, in ink", () => {
  const { strokes, fills } = drawFolder();
  expect([...strokes, ...fills].some((l) => l.tone === "red")).toBe(false);
  const at = strokes.flatMap((l) => xs(l.d));
  expect(Math.min(...at.flat())).toBeGreaterThanOrEqual(0);
  expect(Math.max(...at.map((p) => p[0]))).toBeLessThanOrEqual(FOLDER.width);
  expect(Math.max(...at.map((p) => p[1]))).toBeLessThanOrEqual(FOLDER.height);
});

it("the colophon shows more lines than the pen keeps, both in the same box and in ink", () => {
  const { built, drawn } = drawSteps();
  const at = [...xs(built), ...drawn.strokes.flatMap((l) => xs(l.d))];
  expect(built.split("M").length).toBeGreaterThan(drawn.strokes.length * 10);
  expect(drawn.strokes.some((l) => l.tone === "red")).toBe(false);
  expect(Math.min(...at.map((p) => Math.min(p[0], p[1])))).toBeGreaterThanOrEqual(0);
  expect(Math.max(...at.map((p) => p[0]))).toBeLessThanOrEqual(STEP.width);
  expect(Math.max(...at.map((p) => p[1]))).toBeLessThanOrEqual(STEP.height);
});
