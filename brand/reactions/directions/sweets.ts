import {
  bead,
  body,
  dough,
  face,
  flavours,
  painted,
  placed,
  shape,
  shine,
  shining,
  sign,
  string,
  through,
  within,
} from "../parts";
import type { Direction } from "./direction";

const { baked, blue, gold, matcha, red, sesame, strawberry, white } = flavours;

const daifuku = { x: 64, foot: 123, wide: 122, tall: 80 };
const berry =
  "M64 78C52 66 36 52 36 32C36 14 56 10 64 24C72 10 92 14 92 32C92 52 76 66 64 78Z";
const seed = (x: number, y: number) =>
  painted("#ffd257", `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.2"/>`);

const bun = through(
  [64, 5],
  [96, 9],
  [117, 28],
  [124, 62],
  [122, 98],
  [106, 119],
  [64, 123],
  [22, 119],
  [6, 98],
  [4, 62],
  [11, 28],
  [32, 9],
);

const swell = (...points: readonly (readonly [number, number])[]) =>
  shape(through(...points));

const mountain = swell(
  [64, 6],
  [77, 10],
  [87, 30],
  [100, 62],
  [118, 92],
  [125, 113],
  [108, 123],
  [64, 124],
  [20, 123],
  [3, 113],
  [10, 92],
  [28, 62],
  [41, 30],
  [51, 10],
);
const snow =
  "M20 -9H108V44Q104 60 95 60Q86 60 83 50Q78 66 68 66Q58 66 55 52Q50 62 41 61Q30 60 20 44Z";
const upper = swell(
  [64, 6],
  [92, 9],
  [115, 22],
  [124, 42],
  [104, 48],
  [64, 44],
  [24, 48],
  [4, 42],
  [13, 22],
  [36, 9],
);
const lower = swell(
  [64, 81],
  [104, 83],
  [123, 92],
  [116, 111],
  [92, 122],
  [64, 124],
  [36, 122],
  [12, 111],
  [5, 92],
  [24, 83],
);
const peeking = (x: number) =>
  dough(bead(x, 62, 19), white, 4) +
  painted(baked.ink, bead(x - 5, 58, 11)) +
  painted(shine, bead(x - 9, 53, 3.5));

// Each meaning is a sweet that says it by what it is.
export const sweets: Direction = {
  // Strawberry daifuku: there is a heart in it.
  kansha:
    body(daifuku, white) +
    painted(strawberry.ink, '<ellipse cx="64" cy="58" rx="33" ry="11"/>') +
    within(
      "daifuku",
      '<path d="M0 0H128V58H97A33 11 0 0 1 31 58H0Z"/>',
      dough(shape(berry), red, 5),
    ) +
    shining("M44 34Q44 26 50 23", 5) +
    seed(60, 38) +
    seed(74, 32) +
    seed(74, 48) +
    seed(54, 52) +
    face({
      x: 64,
      y: 94,
      wide: 1.6,
      eyes: "shut",
      mouth: "smile",
      flavour: white,
    }),
  // A bun in the steamer: not done yet, and very much at it.
  taiouchuu:
    string("M42 26Q35 20 42 14Q48 10 43 6", 7, sesame.dough) +
    string("M86 26Q79 20 86 14Q92 10 87 6", 7, sesame.dough) +
    body({ x: 64, foot: 102, wide: 106, tall: 74 }, white) +
    face({
      x: 64,
      y: 63,
      wide: 1.6,
      eyes: "shut",
      mouth: "smile",
      flavour: white,
    }) +
    dough('<rect x="4" y="86" width="120" height="38" rx="12"/>', baked) +
    string("M10 106H118", 5, baked.foot) +
    shining("M14 95H30", 5),
  // Somebody looks out of the dorayaki.
  mimashita:
    painted(
      strawberry.ink,
      '<rect x="10" y="44" width="108" height="42" rx="18"/>',
    ) +
    dough(lower, gold, 4) +
    dough(placed({ x: 5.8, y: 10, wide: 0.91 }, lower), baked) +
    dough(upper, gold, 4) +
    dough(placed({ x: 5.8, y: 1, wide: 0.91, tall: 0.86 }, upper), baked) +
    peeking(41) +
    peeking(87) +
    shining("M19 29Q26 19 38 16"),
  // A tea bun with the answer burnt in.
  ryoukai:
    dough(shape(bun), matcha) +
    shining("M14 44Q17 25 31 17") +
    painted(
      baked.ink,
      sign("了", { x: 17, y: 24, wide: 42, tall: 54 }) +
        sign("解", { x: 63, y: 23, wide: 50, tall: 56 }),
    ) +
    face({
      x: 64,
      y: 97,
      wide: 1.4,
      eyes: "smiling",
      mouth: "smile",
      flavour: matcha,
    }),
  // The mountain in sugar: the best there is in the country.
  sugoi:
    dough(within("foot", '<path d="M0 44H128V128H0Z"/>', mountain), blue) +
    dough(within("mountain", mountain, shape(snow)), white, 7) +
    shining("M47 24Q50 14 57 12", 5) +
    face({
      x: 64,
      y: 89,
      wide: 1.8,
      eyes: "smiling",
      mouth: "open",
      flavour: blue,
    }),
};
