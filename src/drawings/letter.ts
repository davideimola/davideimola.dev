// The newsletter as a letter: coming out of its envelope on /newsletter, sealed
// with the mark's red knot on /newsletter/confirmed. The open one stays in ink,
// because the red on that page is the marker's; the confirmed page has no marker.
// A message sent from /contact is the same envelope with its seal in ink.
import { createSvgPen, type Drawing, drawSvg, type P3 } from "@davideimola/brand/objects";
import { box, frame, plate, poly, put, stage } from "./shapes";

export const LETTER = { width: 300, height: 256 };
const [W, H] = [110, 140]; // half the width, the height
const V = 58; // where the flaps meet

export function drawLetter(sealed?: "ink" | "red"): Drawing {
  const pen = createSvgPen();
  const { scene, turn } = stage(0.16, -0.32);
  const letter = put(turn, [0, 0, 0], [0, 0, sealed ? 0.06 : 0]);

  if (sealed) {
    pen.solid(letter, box(W * 2, H, 6, 0, H / 2, 0));
    pen.solid(
      letter,
      plate(
        poly([
          [-W, H],
          [0, V],
          [W, H],
        ]),
        2
      ).translate(0, 0, 3)
    );
    const seal = put(letter, [0, V + 6, 6], [0, 0, -0.14]);
    pen.solid(seal, box(26, 24, 4), { tone: sealed });
  } else {
    // The flap, open behind; the sheet; the pocket in front of it.
    pen.solid(
      letter,
      plate(
        poly([
          [-W, H],
          [W, H],
          [0, H + 76],
        ]),
        1.5
      ).translate(0, 0, -6)
    );
    pen.solid(letter, box(W * 2, H, 2, 0, H / 2, -3));
    const sheet = put(letter, [4, 88, 1], [0, 0, -0.05]);
    pen.solid(sheet, box(W * 1.7, H, 1.5, 0, H / 2, 0));
    pen.stroke(sheet, frame(-78, 74, 48, 46, 1.6), true);
    for (const [y, x, w] of [
      [118, -14, 60],
      [104, -14, 88],
      [90, -14, 80],
      [76, -14, 86],
      [56, -78, 152],
      [42, -78, 140],
    ])
      pen.stroke(sheet, [
        [x, y, 1.6],
        [x + w, y, 1.6],
      ]);
    pen.solid(
      letter,
      plate(
        poly([
          [-W, 0],
          [W, 0],
          [W, H],
          [0, V],
          [-W, H],
        ]),
        2
      ).translate(0, 0, 4)
    );
  }
  // The side folds, from the feet to the edge of the flap.
  for (const side of [-1, 1]) {
    const fold: P3[] = [
      [side * W, 0, 6.6],
      [side * 16, V + (16 * (H - V)) / W - (sealed ? 1 : 0), 6.6],
    ];
    pen.stroke(letter, fold);
  }
  return drawSvg(scene, { x: LETTER.width / 2, y: LETTER.height - 14 });
}
