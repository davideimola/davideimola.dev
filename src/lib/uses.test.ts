// @vitest-environment node
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { DESK, drawDesk } from "../drawings/desk";
import { HARDWARE } from "./uses";

const parts = drawDesk();

describe("the desk on /uses", () => {
  it("has every listed thing on it, once, and nothing the list does not name", () => {
    expect(HARDWARE.map((h) => h.thing).sort()).toEqual(parts.map((p) => p.thing).sort());
  });

  for (const { thing, drawing, red } of parts)
    it(`${thing}: stays in the box, and is red only when it is the one`, () => {
      expect(drawing.strokes.length).toBeGreaterThan(0);
      expect([...drawing.strokes, ...drawing.fills].some((l) => l.tone === "red")).toBe(false);
      expect(red.some((f) => f.tone === "red")).toBe(true);
      // One clean patch, not hundreds of slivers that let the paper through.
      for (const { d } of red) expect(d.split("M").length - 1).toBeLessThan(12);
      for (const { d } of drawing.strokes)
        for (const [, x, y] of d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)) {
          expect(Number(x)).toBeGreaterThanOrEqual(0);
          expect(Number(x)).toBeLessThanOrEqual(DESK.width);
          expect(Number(y)).toBeGreaterThanOrEqual(0);
          expect(Number(y)).toBeLessThanOrEqual(DESK.height);
        }
    });
});

// Painting one thing must never paint another: the desk once turned the mouse red.
describe("the red one", async () => {
  const { width, height } = DESK;
  const COLOUR = { red: "#f00", paper: "#fff", ink: "#fff" };
  const painted = await Promise.all(
    parts.map(async ({ thing, red }) => {
      const paths = red.map((f) => `<path d="${f.d}" fill="${COLOUR[f.tone]}"/>`).join("");
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#fff"/>${paths}</svg>`;
      const px = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer();
      const on = Array.from({ length: width * height }, (_, i) => px[i * 3 + 1] < 128);
      return { thing, on, area: on.filter(Boolean).length };
    })
  );
  for (const a of painted)
    it(`${a.thing}: is the only one painted`, () => {
      const spilt = painted
        .filter((b) => b !== a)
        .map((b) => [b.thing, b.on.filter((v, i) => v && a.on[i]).length / b.area] as const)
        .filter(([, share]) => share > 0.05)
        .map(([thing, share]) => `${thing} ${Math.round(share * 100)}%`);
      expect(spilt).toEqual([]);
    });
});
