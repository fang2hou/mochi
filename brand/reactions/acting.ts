import { ink, kinako, leaf, rose, sakura, sora, white, yomogi } from "./dyes";
import type { Reaction } from "./film";
import { drops, run, spark } from "./flecks";
import { type Mark, mochiWith, tickShape } from "./mochi";
import { shapeOf, type Sign } from "./shapes";
import { clamp, mix, passed, soft, type Step, track } from "./springs";

// First the word, and then the act that leads back to it.
const firm = { pull: 24, calm: 0.8 };
const lively = { pull: 24, calm: 0.36 };

const ground = 121;
const readFor = 1.1;

const sign = (
  shape: Sign,
  from: Mark["from"],
  x: number,
  y: number,
  wide: number,
  tall: number,
): Mark => ({ shape: shapeOf(shape), from, x, y, wide, tall, thick: 2.4 });

// Two signs beside each other, as high as there is room.
const pair = (left: Sign, right: Sign): readonly Mark[] => [
  sign(left, "left", 40, 64, 43, 74),
  sign(right, "right", 88, 64, 43, 74),
];

// Its word lets go at `readFor` and comes again at `back`, with a wobble.
const spoken = (length: number, back: number) => {
  const of = (rest: number, steps: readonly Step[]) =>
    track(length, rest, steps);
  return {
    of,
    share: of(1, [
      [readFor, 0, { pull: 26, calm: 0.9 }],
      [back, 1, { pull: 24, calm: 0.9 }],
    ]),
    squash: of(1, [
      [readFor - 0.1, 1, firm],
      [back + 0.02, 1.05, { pull: 34, calm: 0.7 }],
      [back + 0.14, 0.93, { pull: 26, calm: 0.7 }],
      [back + 0.24, 1, { pull: 28, calm: 0.5 }],
    ]),
  };
};

function thanks(): Reaction {
  const back = 2.42;
  const { of, share, squash } = spoken(3.04, back);
  const body = of(1, [
    [1.16, 1.3, firm],
    [1.42, 0.64, { pull: 11, calm: 1 }],
    [2.0, 1.12, { pull: 13, calm: 0.5 }],
    [2.36, 1, firm],
  ]);
  const bow = of(0, [
    [1.4, 1, { pull: 11, calm: 1 }],
    [2.0, 0, { pull: 13, calm: 0.7 }],
  ]);
  const shut = of(0, [
    [1.32, 1, firm],
    [2.12, 0, firm],
  ]);
  const joy = of(0, [
    [2.08, 1, firm],
    [2.7, 0, firm],
  ]);
  const marks = pair("感", "謝");
  return {
    name: "mochi-kansha",
    meaning: "感謝",
    beats: [
      110,
      ...run(110, 134, 4),
      ...run(134, 238, 5),
      ...run(238, 298, 4),
      6,
    ],
    draw: (at) => {
      const hands = 18 * clamp(bow(at) * 1.6 - 0.5);
      return mochiWith(
        {
          size: 92,
          foot: ground,
          squash: body(at),
          faceY: -0.14 * bow(at),
          lids: shut(at),
          joy: joy(at),
          blush: 0.6 + 0.4 * joy(at),
          cheek: rose,
          nubs: [-1, 1].map((side) => ({
            x: side * 31,
            y: 4,
            wide: hands * 1.35,
            tall: hands * 0.72,
          })),
        },
        { share: share(at), squash: squash(at), marks, dye: sakura },
      );
    },
  };
}

// Seen from the front it is no more than a bar with a row of keys.
function keyboard(share: number, foot: number): string {
  if (share < 0.1) return "";
  const [wide, tall] = [98 * share, 15 * share];
  const keys = Array.from(
    { length: 9 },
    (_, index) => (index - 4) * 9.6 * share,
  )
    .map(
      (x) =>
        `<rect x="${(64 + x - 3 * share).toFixed(2)}" y="${(foot - tall + 3.4 * share).toFixed(2)}" width="${(6 * share).toFixed(2)}" height="${(4.4 * share).toFixed(2)}" rx="1.4" fill="${white.shade}"/>`,
    )
    .join("");
  return `<rect x="${(64 - wide / 2).toFixed(2)}" y="${(foot - tall).toFixed(2)}" width="${wide.toFixed(2)}" height="${tall.toFixed(2)}" rx="${(5 * share).toFixed(2)}" fill="${ink}" stroke="${white.edge}" stroke-width="2"/>${keys}`;
}

function atWork(): Reaction {
  const from = 1.26;
  const back = 2.24;
  const { of, share, squash } = spoken(2.86, back);
  const work = of(0, [
    [from - 0.1, 1, firm],
    [back - 0.04, 0, firm],
  ]);
  const marks = [
    sign("対", "left", 42, 43, 41, 44),
    sign("応", "right", 86, 43, 41, 44),
    sign("中", "mouth", 64, 88.5, 48, 37),
  ];
  const strokesPerSecond = 5;
  return {
    name: "mochi-taiouchuu",
    meaning: "対応中",
    beats: [110, ...run(110, 122, 4), ...run(122, 226, 4), ...run(226, 286, 5)],
    draw: (at) => {
      const busy = clamp(work(at));
      const turn = (at - from) * strokesPerSecond * 2 * Math.PI;
      const hand = (side: number) => {
        // High for a moment, down in an instant.
        const up =
          (0.5 + 0.5 * Math.sin(turn + (side > 0 ? Math.PI : 0))) ** 0.7;
        return {
          x: side * (24 - 3 * up),
          y: (13 + 19 * up) * busy,
          wide: 27 * busy * (1.08 - 0.14 * up),
          tall: 20 * busy * (0.88 + 0.24 * up),
          turn: side * 16 * up,
        };
      };
      return mochiWith(
        {
          size: 104,
          foot: ground - 6 * busy,
          x: 64 + 1.6 * busy * Math.sin(turn),
          squash: 1 + busy * (0.13 + 0.05 * Math.cos(2 * turn)),
          lean: 0.05 * busy * Math.sin(turn),
          faceY: 0.12 * busy,
          lids: 0.3 * busy,
          blush: 0.6 + 0.4 * busy,
          before: keyboard(busy, ground + 1.5),
          nubs: [hand(-1), hand(1)],
        },
        { share: share(at), squash: squash(at), marks, dye: white },
        drops(at, from, back, 28, 46),
      );
    },
  };
}

function checked(): Reaction {
  const back = 2.42;
  const { of, share, squash } = spoken(3.04, back);
  const reads = { pull: 13, calm: 1 };
  const quick = { pull: 34, calm: 1 };
  const look = of(0, [
    [1.18, -1, quick],
    [1.34, 1, reads],
    [1.62, -1, quick],
    [1.74, 1, reads],
    [2.04, 0, firm],
  ]);
  const line = of(0, [
    [1.18, 1, quick],
    [1.6, -0.6, quick],
    [2.04, 0, firm],
  ]);
  const nod = of(0, [
    [2.06, 1, { pull: 30, calm: 0.8 }],
    [2.2, 0, lively],
  ]);
  const wide = of(0, [
    [1.18, 1, firm],
    [2.04, 0, firm],
  ]);
  const come = of(1, [
    [readFor, 0, { pull: 26, calm: 0.9 }],
    [2.18, 1, { pull: 30, calm: 0.42 }],
  ]);
  return {
    name: "mochi-kakunin",
    meaning: "確認しました",
    beats: [
      110,
      ...run(110, 134, 4),
      ...run(134, 206, 5),
      ...run(206, 294, 4),
      10,
    ],
    draw: (at) =>
      mochiWith(
        {
          size: 110,
          foot: ground,
          squash: 1 - 0.2 * nod(at),
          lean: 0.17 * look(at),
          faceX: 0.17 * look(at),
          faceY: 0.09 * line(at) - 0.1 * nod(at) + 0.24 * come(at),
          eyes: 1.18 + 0.32 * wide(at),
          joy: nod(at) * 1.2,
          blush: 0.6,
        },
        {
          share: share(at),
          squash: squash(at),
          dye: yomogi,
          marks: [
            sign("確", "left", 42, 45, 41, 49),
            sign("認", "right", 86, 45, 41, 49),
            {
              shape: tickShape,
              from: "mouth",
              x: 64,
              y: 93,
              wide: 42,
              tall: 28,
              thick: 5,
              colour: leaf,
              come: come(at) * mix(0.72, 1, clamp(share(at))),
            },
          ],
        },
      ),
  };
}

function understood(): Reaction {
  const back = 2.3;
  const { of, share, squash } = spoken(2.9, back);
  const body = of(1, [
    [1.12, 0.62, { pull: 20, calm: 0.9 }],
    [1.36, 1.5, { pull: 32, calm: 0.36 }],
    [2.0, 1.2, { pull: 34, calm: 0.7 }],
    [2.14, 1.46, { pull: 32, calm: 0.5 }],
    [back, 1, firm],
  ]);
  const drowsy = of(0, [
    [1.12, 1, firm],
    [1.36, 0, { pull: 40, calm: 0.9 }],
  ]);
  const salute = of(0, [
    [1.5, 1, { pull: 32, calm: 0.4 }],
    [2.24, 0, firm],
  ]);
  const nod = of(0, [
    [2.0, 1, { pull: 34, calm: 0.8 }],
    [2.14, 0, firm],
  ]);
  const marks = pair("了", "解");
  return {
    name: "mochi-ryoukai",
    meaning: "了解",
    beats: [
      110,
      ...run(110, 138, 4),
      ...run(138, 162, 3),
      ...run(162, 198, 6),
      ...run(198, 282, 4),
      8,
    ],
    draw: (at) => {
      const tall = body(at);
      const up = clamp(salute(at), 0, 1.15);
      const gleam = Math.sin(Math.PI * passed(at, 1.6, 1.98));
      return mochiWith(
        {
          size: 90,
          foot: ground,
          squash: tall,
          faceY: 0.06 * (1 - drowsy(at)) - 0.14 * nod(at),
          lids: drowsy(at),
          eyes: 1.25,
          blush: 0.6,
          nubs: [
            {
              x: mix(44, 33, up),
              y: mix(0.4, 0.6, up) * 61 * tall,
              wide: 34 * up,
              tall: 14 * up,
              turn: 34,
            },
          ],
        },
        { share: share(at), squash: squash(at), marks, dye: sora },
        spark(111, 24, 13 * gleam, kinako.dough, kinako.edge),
      );
    },
  };
}

function best(): Reaction {
  const leap = 1.42;
  const lands = 1.98;
  const back = 2.36;
  const { of, share, squash } = spoken(3, back);
  const body = of(1, [
    [1.12, 0.5, { pull: 20, calm: 0.9 }],
    [leap - 0.04, 1.42, { pull: 26, calm: 0.7 }],
    [leap + 0.2, 1.08, { pull: 16, calm: 0.8 }],
    [lands - 0.02, 0.62, { pull: 44, calm: 0.9 }],
    [lands + 0.1, 1, { pull: 22, calm: 0.22 }],
  ]);
  const joy = of(0, [
    [leap, 1, firm],
    [back + 0.3, 0, firm],
  ]);
  const cheer = of(0, [
    [leap, 1, firm],
    [back, 0, firm],
  ]);
  const marks = pair("最", "高");
  return {
    name: "mochi-saikou",
    meaning: "最高",
    beats: [
      110,
      ...run(110, 134, 4),
      ...run(134, 206, 4),
      ...run(206, 290, 4),
      10,
    ],
    draw: (at) => {
      const flight = passed(at, leap, lands);
      const high = 34 * 4 * flight * (1 - flight);
      const glow = passed(at, leap + 0.14, back + 0.06);
      const shine = Math.sin(Math.PI * glow) ** 0.6;
      return mochiWith(
        {
          size: 84,
          foot: ground - high,
          squash: body(at),
          joy: joy(at),
          cheer: cheer(at),
          faceY: 0.06 * cheer(at),
          blush: 0.6 + 0.4 * joy(at),
        },
        { share: share(at), squash: squash(at), marks, dye: kinako },
        [
          { x: 17, y: 40, size: 14 },
          { x: 109, y: 30, size: 17 },
          { x: 106, y: 80, size: 10 },
          { x: 20, y: 84, size: 9 },
        ]
          .map(({ x, y, size }) =>
            spark(
              64 + (x - 64) * mix(0.7, 1, soft(glow * 3)),
              y,
              size * shine,
              kinako.dough,
              kinako.edge,
            ),
          )
          .join(""),
      );
    },
  };
}

export const acting: readonly Reaction[] = [
  thanks(),
  atWork(),
  checked(),
  understood(),
  best(),
];
