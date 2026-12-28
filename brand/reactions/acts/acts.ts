import {
  awed,
  blush,
  brows,
  drop,
  heart,
  laughing,
  limb,
  round,
  shut,
  smile,
  starry,
} from "../figure";
import {
  bead,
  dough,
  type Flavour,
  flavours,
  gloss,
  painted,
  placed,
  shape,
  shine,
  shining,
  type Stand,
  standing,
  string,
} from "../parts";

const { blue, gold, matcha, red, slate, strawberry, white } = flavours;

const body = (stand: Stand, flavour: Flavour) =>
  dough(standing(stand), flavour) + gloss(stand, 0.9);

const feet = (x: number, apart: number, y: number, flavour: Flavour) =>
  limb(`M${x - apart} ${y - 8}V${y}`, flavour, 20) +
  limb(`M${x + apart} ${y - 8}V${y}`, flavour, 20);

// Lighter where the light falls on them, and with a deeper edge, so the two hands are read in front of the body.
const hands = {
  ...strawberry,
  dough: "#ffc9cd",
  foot: "#d87a83",
  edge: "#e58c94",
};
const palm = (side: -1 | 1) =>
  dough(
    placed(
      { x: 64 + side * 9.5, y: 93, turn: side * -8 },
      '<ellipse rx="10.5" ry="25"/>',
    ),
    hands,
    4,
  );

// Hands pressed together, eyes closed, and its heart full.
export const thanking =
  body({ x: 64, foot: 122, wide: 120, tall: 110 }, strawberry) +
  brows({ x: 64, y: 30, apart: 28 }, -3.5, strawberry) +
  shut({ x: 64, y: 46, apart: 28, size: 1.25 }, strawberry) +
  blush({ x: 64, y: 62, apart: 43 }) +
  smile(64, 54, 20, strawberry) +
  limb("M13 88Q18 116 52 108", strawberry, 18) +
  limb("M115 88Q110 116 76 108", strawberry, 18) +
  palm(-1) +
  palm(1) +
  heart(17, 21, 0.42, -14) +
  heart(111, 21, 0.42, 14);

const headband =
  dough(string("M17 46Q64 20 111 46", 15), white, 4) +
  dough(shape("M102 40L121 24L126 36L121 54Z"), white, 3) +
  painted(
    blue.ink,
    string("M26 47L35 33M46 39L55 25M69 37L78 24M90 42L99 30", 5),
  );

// With a headband at the laptop. `left` and `right` say how far each arm is raised.
export function working(
  left: number,
  right: number,
  sweat: number,
  lid = "",
): string {
  const nod = left > right ? -1.5 : 1.5;
  return (
    placed(
      { y: Math.abs(nod) },
      body({ x: 64, foot: 118, wide: 112, tall: 98 }, gold) +
        headband +
        brows({ x: 64, y: 54, apart: 21, size: 1.1 }, 1.6, gold) +
        round({ x: 64, y: 67, apart: 20, size: 0.95 }, gold),
    ) +
    dough('<rect x="22" y="80" width="84" height="44" rx="8"/>', slate, 5) +
    (lid === "" ? painted(shine, bead(64, 101, 6)) : lid) +
    limb(`M11 ${92 - left * 0.4}L17 ${108 - left}`, gold, 20) +
    limb(`M117 ${92 - right * 0.4}L111 ${108 - right}`, gold, 20) +
    (lid === ""
      ? drop(12 - sweat, 28 - sweat, 0.9, -40) +
        drop(27 - sweat * 0.6, 16 - sweat, 0.75, -24) +
        drop(101 + sweat * 0.6, 17 - sweat, 0.9, 30)
      : drop(-2 - sweat, 48 - sweat, 1.1, -40) +
        drop(130 + sweat, 48 - sweat, 1.1, 40))
  );
}

// It has gone over the paper with the glass and put its mark on it. `paper` is the height it holds it at.
export const confirming = (paper: number) =>
  feet(76, 17, 117, blue) +
  body({ x: 76, foot: 115, wide: 90, tall: 96 }, blue) +
  round({ x: 86, y: 50, apart: 16 }, blue) +
  laughing(86, 65, 20, 14, blue) +
  blush({ x: 87, y: 66, apart: 26, size: 0.7 }) +
  placed(
    { x: 37, y: paper, turn: -7 },
    dough('<rect x="-32" y="-42" width="64" height="82" rx="7"/>', white, 5) +
      string("M-18 -26H18M-18 -12H18", 5.5, "#a9a094") +
      painted(red.dough, string("M-19 12L-5 27L24 -8", 13)),
  ) +
  dough(string("M100 40L110 58", 11), flavours.baked, 3) +
  `<circle cx="91" cy="24" r="17" fill="#d4e3f2" stroke="${flavours.baked.foot}" stroke-width="7"/>` +
  shining("M82 22Q84 15 90 14", 4) +
  limb("M112 88Q120 74 110 60", blue, 18) +
  limb("M64 106Q54 110 44 106", blue, 18);

// Chest out, hand to the brow.
export const saluting =
  feet(58, 16, 117, matcha) +
  dough(
    shape(
      "M58 12C90 12 100 44 100 74C100 102 88 112 58 112C28 112 16 102 16 74C16 44 26 12 58 12Z",
    ),
    matcha,
  ) +
  shining("M25 52Q28 32 40 24") +
  limb("M20 78Q12 90 17 102", matcha, 17) +
  brows({ x: 58, y: 38, apart: 19, size: 1.1 }, 3, matcha) +
  round({ x: 58, y: 55, apart: 18, size: 1.05 }, matcha) +
  smile(58, 74, 22, matcha) +
  limb("M98 84L118 60L86 40", matcha, 17) +
  string("M106 28L112 18M118 38L125 32", 5, gold.foot);

const burst = (turn: number, far: number) =>
  dough(
    placed(
      { x: 64, y: 64, turn },
      `<path d="M${Array.from({ length: 28 }, (_, index) => {
        const from = index % 2 === 0 ? far : far - 17;
        const way = (index * Math.PI) / 14;
        return `${(from * Math.sin(way)).toFixed(1)} ${(-from * Math.cos(way)).toFixed(1)}`;
      }).join("L")}Z"/>`,
    ),
    gold,
    5,
  );

// Thrown back in awe before a burst of light.
export const marvelling = (turn: number, far: number, up: number): string =>
  burst(turn, far) +
  limb(`M34 92Q18 78 ${15 - up * 0.3} ${50 - up}`, white, 17) +
  limb(`M94 92Q110 78 ${113 + up * 0.3} ${50 - up}`, white, 17) +
  placed(
    { y: -up * 0.6 },
    body({ x: 64, foot: 119, wide: 76, tall: 86 }, white) +
      starry({ x: 64, y: 61, apart: 17.5, size: 1.02 }, white) +
      awed(64, 93, 30, 34, white) +
      blush({ x: 64, y: 79, apart: 28, size: 0.7 }),
  );
