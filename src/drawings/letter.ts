// A message sent from /contact: a sealed envelope. The seal is in ink, because the
// red on that page is the marker's.
import { createSvgPen, type Drawing, drawSvg, type P3 } from "@davideimola/brand/objects";
import { box, plate, poly, put, stage } from "./shapes";

export const LETTER = { width: 300, height: 256 };
const [W, H] = [110, 140]; // half the width, the height
const V = 58; // where the flaps meet

export function drawLetter(): Drawing {
  const pen = createSvgPen();
  const { scene, turn } = stage(0.16, -0.32);
  const letter = put(turn, [0, 0, 0], [0, 0, 0.06]);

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
  pen.solid(seal, box(26, 24, 4), { tone: "ink" });
  // The side folds, from the feet to the edge of the flap.
  for (const side of [-1, 1]) {
    const fold: P3[] = [
      [side * W, 0, 6.6],
      [side * 16, V + (16 * (H - V)) / W - 1, 6.6],
    ];
    pen.stroke(letter, fold);
  }
  return drawSvg(scene, { x: LETTER.width / 2, y: LETTER.height - 14 });
}
