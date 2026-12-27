import {
  bead,
  flavours,
  outline,
  painted,
  placed,
  shape,
  type Stand,
  string,
} from "../parts";
import type { Direction } from "./direction";

const { blue, gold, matcha, sesame, strawberry, white } = flavours;
const ground = gold.ink;

const disc = (radius: number, colour: string) =>
  `<circle cx="64" cy="64" r="${radius}" fill="${colour}"/>`;
const crested = (art: string) =>
  disc(63, gold.dough) + disc(56.5, ground) + art;
const cake = (stand: Stand) => shape(outline(stand));
const around = (count: number, art: string, from = 0) =>
  Array.from({ length: count }, (_, index) =>
    placed({ x: 64, y: 64, turn: from + (index * 360) / count }, art),
  ).join("");

const comma =
  "M0 -47A47 47 0 0 1 44.2 16A40 40 0 0 0 14 -16A18.5 18.5 0 1 1 0 -47Z";

// Flat, by compass and rule, and light on ink inside a gold ring.
export const crest: Direction = {
  // Five rice cakes are a plum blossom.
  kansha: crested(
    painted(
      strawberry.dough,
      around(5, cake({ x: 0, foot: -11, wide: 48, tall: 36 })),
    ) + painted(gold.dough, bead(64, 64, 9)),
  ),
  // Three of them go round, as the old crest of three commas does.
  taiouchuu: crested(painted(sesame.dough, around(3, shape(comma)))),
  // The pupil of the eye is a rice cake.
  mimashita: crested(
    painted(
      blue.dough,
      '<path d="M13 64A66 66 0 0 1 115 64A66 66 0 0 1 13 64Z"/>',
    ) +
      disc(27, white.dough) +
      painted(ground, cake({ x: 64, foot: 78, wide: 40, tall: 28 })),
  ),
  ryoukai: crested(
    painted(matcha.dough, cake({ x: 64, foot: 100, wide: 94, tall: 70 })) +
      string("M45 68L59 82L84 54", 13, ground),
  ),
  sugoi: crested(
    painted(
      gold.dough,
      cake({ x: 64, foot: 104, wide: 72, tall: 48 }) +
        [-66, -44, -22, 0, 22, 44, 66]
          .map((turn) =>
            placed(
              { x: 64, y: 91, turn },
              '<rect x="-3.2" y="-61" width="6.4" height="19" rx="3.2"/>',
            ),
          )
          .join(""),
    ) +
      painted(
        ground,
        '<ellipse cx="53" cy="82" rx="4" ry="5.5"/><ellipse cx="75" cy="82" rx="4" ry="5.5"/>',
      ) +
      string("M58.5 91Q64 95.5 69.5 91", 4, ground),
  ),
};
