// A skill is a folder with a SKILL.md in it: the folder open, the file coming
// out, its frontmatter between two rules and the instructions under it. In ink
// only: the red on /skills is the marker's.
import { createSvgPen, type Drawing, drawSvg } from "@davideimola/brand/objects";
import { box, plate, poly, put, stage } from "./shapes";

export const FOLDER = { width: 320, height: 270 };
const [W, H] = [118, 136]; // half the width, the height

export function drawFolder(): Drawing {
  const pen = createSvgPen();
  const { scene, turn } = stage(0.2, -0.36);

  // The back, with its tab.
  pen.solid(
    turn,
    plate(
      poly([
        [-W, 0],
        [W, 0],
        [W, H],
        [-20, H],
        [-34, H + 18],
        [-W, H + 18],
      ]),
      2
    ).translate(0, 0, -16)
  );

  // Another file behind, then the SKILL.md.
  pen.solid(put(turn, [22, 40, -9], [0, 0, -0.1]), box(150, 148, 1.2, 0, 74, 0));
  const file = put(turn, [-14, 52, -2], [0, 0, 0.05]);
  pen.solid(file, box(158, 166, 1.2, 0, 83, 0));
  const line = (x: number, y: number, w: number) =>
    pen.stroke(file, [
      [x, y, 1.4],
      [x + w, y, 1.4],
    ]);
  for (const y of [150, 112]) for (const x of [-64, -52, -40]) line(x, y, 6);
  line(-64, 137, 58);
  line(-64, 124, 112);
  line(-64, 96, 76);
  line(-64, 82, 124);
  line(-64, 68, 104);

  // The front, leaning towards the reader.
  const front = put(turn, [0, 0, 8], [0.3, 0, 0]);
  pen.solid(
    front,
    plate(
      poly([
        [-W, 0],
        [W, 0],
        [W, H - 26],
        [-W, H - 26],
      ]),
      2
    )
  );
  return drawSvg(scene, { x: FOLDER.width / 2, y: FOLDER.height - 34 });
}
