import { pathOf } from "../../registry/ui/soft-shape";
import {
  at,
  body,
  dough,
  face,
  filled,
  flavours,
  ink,
  line,
  paper,
  rope,
  sign,
  standing,
  thing,
  through,
  within,
} from "./parts";

export interface Frame {
  readonly art: string;
  // In hundredths of a second, as a GIF counts.
  readonly hold: number;
}

export interface Reaction {
  readonly name: string;
  readonly word: string;
  // The first one is also the still picture.
  readonly frames: readonly Frame[];
}

const still = (name: string, word: string, ...art: readonly string[]) => ({
  name,
  word,
  frames: [{ art: art.join(""), hold: 0 }],
});

const red = "#d23b34";
const wood = "#a8662d";
const bark = "#5b3413";

const ryoukai = still(
  "mochi-ryoukai",
  "了解です",
  body({ x: 64, foot: 122, wide: 114, tall: 60 }, flavours.plain),
  face({ x: 64, y: 95, size: 1.15, eyes: "happy", mouth: "smile" }),
  sign("了", { x: 8, y: 7, wide: 48, tall: 62 }, "#1f62b5", 6),
  sign("解", { x: 60, y: 6, wide: 62, tall: 64 }, "#1f62b5", 6),
);

const mitemasu = still(
  "mochi-mitemasu",
  "見ています",
  body({ x: 58, foot: 122, wide: 104, tall: 84 }, flavours.plain),
  face({ x: 27, y: 74, size: 1.25, eyes: "open", mouth: "none", apart: 0 }),
  line("M36 101Q42 105 48 101", ink, 5.5),
  line("M100 96L114 113", bark, 21),
  line("M100 96L114 113", wood, 10),
  `<circle cx="76" cy="62" r="39" fill="#cfeaf8" stroke="${bark}" stroke-width="10"/><ellipse cx="73" cy="59" rx="20" ry="23" fill="${ink}"/><circle cx="65" cy="49" r="8" fill="${paper}"/>`,
);

const ok = still(
  "mochi-ok",
  "問題ありません",
  rope("M29 68L51 95Q70 60 101 28", 40, flavours.matcha),
  face({ x: 51, y: 87, size: 0.9, eyes: "happy", mouth: "smile", apart: 12 }),
);

const mallet = (x: number, low: number, turn: number) =>
  at(
    x,
    low,
    line("M10 -34L73 -34", bark, 19) +
      line("M10 -34L73 -34", wood, 9) +
      thing(
        "M-17 -55H17Q22 -55 22 -50V-5Q22 0 17 0H-17Q-22 0 -22 -5V-50Q-22 -55 -17 -55Z",
        "#d99a55",
        bark,
      ) +
      filled("M-22 -18H22V-5Q22 0 17 0H-17Q-22 0 -22 -5Z", wood),
    turn,
  );

const pounded = (tall: number, gap: number, turn: number, hold: number) => ({
  hold,
  art:
    mallet(40, 128 - tall - gap, turn) +
    body({ x: 64, foot: 122, wide: 126 - tall * 0.35, tall }, flavours.plain) +
    face({
      x: 64,
      y: 122 - tall * 0.52,
      size: 1.2,
      eyes: "tight",
      mouth: "open",
    }),
});

const taiouchuu: Reaction = {
  name: "mochi-taiouchuu",
  word: "対応中です",
  frames: [
    pounded(56, 4, -8, 40),
    pounded(46, 0, 0, 10),
    pounded(42, 0, 2, 30),
    pounded(50, 2, -4, 14),
    pounded(60, 4, -10, 14),
    pounded(58, 6, -12, 30),
  ],
};

const kanryou = still(
  "mochi-kanryou",
  "完了しました",
  `<circle cx="56" cy="55" r="50" fill="${red}" stroke="${paper}" stroke-width="5"/>`,
  sign("済", { x: 20, y: 16, wide: 70, tall: 70 }, paper, 0),
  body({ x: 88, foot: 122, wide: 68, tall: 42 }, flavours.plain),
  face({ x: 88, y: 104, size: 0.85, eyes: "happy", mouth: "smile" }),
);

const heart =
  "M0 9C-4 1 -20 -2 -20 -15C-20 -27 -5 -29 0 -18C5 -29 20 -27 20 -15C20 -2 4 1 0 9Z";

const arigatou = still(
  "mochi-arigatou",
  "ありがとうございます",
  at(
    74,
    113,
    at(
      -64,
      -122,
      body({ x: 64, foot: 122, wide: 108, tall: 88 }, flavours.strawberry) +
        face({
          x: 46,
          y: 82,
          size: 1.4,
          eyes: "shut",
          mouth: "smile",
          apart: 15,
        }),
    ),
    -23,
  ),
  at(99, 34, `<g transform="scale(1.1)">${thing(heart, red, paper)}</g>`),
);

const otsukare = still(
  "mochi-otsukare",
  "お疲れさまです",
  thing(
    "M66 46H120L116 100Q115 110 105 110H81Q71 110 70 100Z",
    "#7fb0c9",
    "#24506a",
  ),
  `<ellipse cx="93" cy="48" rx="27" ry="8.5" fill="#8fc043" stroke="#24506a" stroke-width="5"/>`,
  line(
    "M82 32Q75 26 82 19Q88 13 82 7M104 32Q97 26 104 19Q110 13 104 7",
    "#93a9b4",
    7,
  ),
  dough(
    through(
      [36, 72],
      [62, 74],
      [80, 86],
      [98, 97],
      [116, 101],
      [122, 113],
      [104, 121],
      [70, 121],
      [36, 122],
      [12, 121],
      [6, 108],
      [7, 90],
      [18, 77],
    ),
    flavours.plain,
  ),
  face({ x: 43, y: 95, size: 1.25, eyes: "shut", mouth: "smile", apart: 16 }),
);

const palm = (side: -1 | 1) =>
  at(
    64 + side * 9,
    108,
    `<ellipse rx="9" ry="17" fill="${flavours.plain.dough}" stroke="${flavours.plain.rim}" stroke-width="5"/>`,
    side * -20,
  );

const onegai = still(
  "mochi-onegai",
  "お願いします",
  body({ x: 64, foot: 122, wide: 116, tall: 108 }, flavours.plain),
  face({
    x: 64,
    y: 62,
    size: 1.65,
    eyes: "pleading",
    mouth: "small",
    apart: 18,
  }),
  line("M22 36L36 29M106 36L92 29", ink, 6),
  palm(-1) + palm(1),
);

const scorch = (size: number) =>
  `<g transform="scale(${size})">${filled("M-24 2Q-26 -20 2 -20Q28 -18 24 4Q14 16 2 10Q-14 18 -24 2Z", "#cf8a38")}</g>`;

const burst = (x: number, y: number, size: number) =>
  at(
    x,
    y,
    `<g transform="scale(${size})">${thing("M0 -16Q3 -3 16 0Q3 3 0 16Q-3 3 -16 0Q-3 -3 0 -16Z", "#ffc22e", "#a86300", 4)}</g>`,
  );

const puffed = (
  tall: number,
  wide: number,
  shine: number,
  hold: number,
): Frame => {
  const foot = 113;
  const outline = pathOf(standing({ x: 64, foot, wide, tall }), 40);
  return {
    hold,
    art:
      thing("M14 112H114V118H14Z", "#f0662c", "#7d2a10", 4) +
      dough(outline, flavours.plain, tall * 0.12) +
      within(
        outline,
        at(64 - wide * 0.3, foot - tall * 0.9, scorch(1)) +
          at(64 + wide * 0.26, foot - tall * 0.94, scorch(0.8)),
      ) +
      face({
        x: 64,
        y: foot - tall * 0.48,
        size: 1.4,
        eyes: shine > 0 ? "happy" : "open",
        mouth: "open",
      }) +
      (shine > 0
        ? burst(101, 27, shine * 1.15) + burst(19, 42, shine * 0.8)
        : ""),
  };
};

const sugoi: Reaction = {
  name: "mochi-sugoi",
  word: "すごい",
  frames: [
    puffed(100, 106, 1, 90),
    puffed(94, 108, 0.9, 12),
    puffed(62, 108, 0, 14),
    puffed(54, 112, 0, 30),
    puffed(66, 108, 0, 12),
    puffed(88, 106, 0, 10),
    puffed(104, 104, 1.12, 10),
  ],
};

const tear = "M0 -18Q12 0 12 8A12 12 0 0 1 -12 8Q-12 0 0 -18Z";
const sweat = (x: number, y: number, size: number, turn: number) =>
  at(
    x,
    y,
    `<g transform="scale(${size})">${thing(tear, "#4b9be8", "#1d568f")}</g>`,
    turn,
  );

const sumimasen = still(
  "mochi-sumimasen",
  "すみません",
  body({ x: 64, foot: 122, wide: 116, tall: 66 }, flavours.soda),
  face({ x: 64, y: 101, size: 1.3, eyes: "shut", mouth: "sad" }),
  line("M30 88L44 80M98 88L84 80", ink, 5.5),
  sweat(72, 28, 0.8, 12),
  sweat(103, 36, 1.25, 28),
);

const hourglass = through(
  [64, 12],
  [92, 15],
  [106, 30],
  [98, 50],
  [77, 65],
  [96, 78],
  [108, 99],
  [96, 114],
  [64, 116],
  [32, 114],
  [20, 99],
  [32, 78],
  [51, 65],
  [30, 50],
  [22, 30],
  [36, 15],
);

const omachi = still(
  "mochi-omachi",
  "少々お待ちください",
  dough(hourglass, flavours.plain, 0),
  within(
    hourglass,
    line("M64 58V100", "#eba92f", 7) +
      filled("M12 124Q36 104 64 86Q92 104 116 124Z", "#eba92f"),
  ),
  face({ x: 64, y: 36, size: 1.25, eyes: "open", mouth: "smile", apart: 13.5 }),
  line("M22 11H106M22 117H106", bark, 17),
  line("M22 11H106M22 117H106", "#c07a38", 7),
);

const scrap = (x: number, y: number, turn: number, colour: string) =>
  at(x, y, line("M-6 0L6 0", colour, 9), turn);

const omedetou = still(
  "mochi-omedetou",
  "おめでとうございます",
  body({ x: 64, foot: 122, wide: 114, tall: 48 }, flavours.plain),
  body({ x: 64, foot: 86, wide: 88, tall: 48 }, flavours.plain),
  face({ x: 64, y: 65, size: 1.1, eyes: "happy", mouth: "smile" }),
  `<circle cx="64" cy="27" r="18" fill="#ff9a1f" stroke="#a34f00" stroke-width="5"/>`,
  thing("M66 11Q74 -1 92 7Q84 19 66 11Z", "#5f9a34", "#2f5512", 4),
  scrap(24, 20, 50, red),
  scrap(12, 48, -30, "#f0b429"),
  scrap(108, 30, -50, red),
  scrap(116, 56, 30, "#f0b429"),
);

export const reactions: readonly Reaction[] = [
  ryoukai,
  mitemasu,
  ok,
  taiouchuu,
  kanryou,
  arigatou,
  otsukare,
  onegai,
  sugoi,
  sumimasen,
  omachi,
  omedetou,
];
