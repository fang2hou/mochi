import {
  bead,
  dough,
  face,
  flavours,
  gloss,
  painted,
  placed,
  shape,
  shine,
  shining,
  standing,
  string,
} from "../parts";
import type { Direction } from "./direction";

const { blue, gold, matcha, sesame, strawberry, white } = flavours;

const bow = { x: 64, foot: 122, wide: 112, tall: 88 };
const tipped = (art: string) =>
  placed({ x: 72, y: 111, turn: -23 }, placed({ x: -64, y: -122 }, art));
const heart =
  "M0 11C-5 3 -19 -2 -19 -14C-19 -25 -5 -27 0 -17C5 -27 19 -25 19 -14C19 -2 5 3 0 11Z";

const teeth = Array.from({ length: 8 }, (_, index) =>
  placed(
    { x: 64, y: 64, turn: index * 45 },
    '<rect x="-13" y="-61" width="26" height="40" rx="7"/>',
  ),
).join("");

const star = Array.from({ length: 10 }, (_, index) => {
  const far = index % 2 === 0 ? 50 : 29;
  const way = (index * Math.PI) / 5;
  return `${64 + far * Math.sin(way)} ${69 - far * Math.cos(way)}`;
}).join("L");

const seeing = { x: 64, foot: 122, wide: 122, tall: 104 };
const eye = (x: number) =>
  dough(bead(x, 70, 25), white, 4) +
  painted(blue.ink, bead(x - 6, 63, 14)) +
  painted(shine, bead(x - 11, 57, 4.5));

// The dumplings of the site. What they mean they become.
export const family: Direction = {
  kansha:
    dough(tipped(standing(bow)), strawberry) +
    tipped(gloss(bow)) +
    tipped(
      face({
        x: 48,
        y: 86,
        wide: 1.6,
        eyes: "shut",
        mouth: "smile",
        flavour: strawberry,
      }),
    ) +
    dough(
      placed({ x: 103, y: 32, wide: 1.15 }, shape(heart)),
      flavours.red,
      4,
    ) +
    shining("M88 15Q90 11 94 11", 4),
  taiouchuu:
    dough(teeth + bead(64, 64, 47), sesame) +
    shining("M30 53Q34 38 47 31") +
    face({
      x: 64,
      y: 64,
      wide: 1.6,
      eyes: "open",
      mouth: "smile",
      flavour: sesame,
    }),
  mimashita:
    dough(standing(seeing), blue) +
    shining("M35 34Q42 27 51 24") +
    eye(37) +
    eye(91) +
    face({
      x: 64,
      y: 92,
      wide: 1.5,
      eyes: "none",
      mouth: "smile",
      flavour: blue,
    }),
  ryoukai:
    dough(string("M27 68Q41 78 50 96Q68 56 101 28", 46), matcha) +
    shining("M15 62Q18 53 27 53") +
    shining("M84 27Q91 19 100 14") +
    face({
      x: 50,
      y: 87,
      wide: 1.15,
      eyes: "smiling",
      mouth: "smile",
      flavour: matcha,
    }),
  sugoi:
    dough(
      `<path d="M${star}Z" stroke="currentColor" stroke-width="22" stroke-linejoin="round"/>`,
      gold,
    ) +
    shining("M55 27Q58 19 63 16") +
    shining("M16 53Q19 50 25 50") +
    face({
      x: 64,
      y: 66,
      wide: 1.5,
      eyes: "smiling",
      mouth: "open",
      flavour: gold,
    }),
};
