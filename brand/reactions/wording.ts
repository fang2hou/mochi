import { azuki, indigo, ink, kinako, leaf } from "./dyes";
import type { Reaction } from "./film";
import { drops, run, spark } from "./flecks";
import { type Letter, lettering } from "./lettering";
import { tickShape } from "./mochi";
import { shapeOf, type Sign, type Stand } from "./shapes";
import { clamp, mix, passed, soft, track } from "./springs";

const firm = { pull: 24, calm: 0.8 };
const ground = 114;

const letter = (
  sign: Sign,
  colour: string,
  stand: Stand,
  more: Partial<Letter> = {},
): Letter => ({
  shape: shapeOf(sign),
  colour,
  stand: { spread: 0.22, ...stand },
  ...more,
});

// While it moves it draws in a little, so that all of it stays in the picture.
const drawnIn = (at: number, from: number, to: number, art: string) => {
  const share =
    soft(passed(at, from, from + 0.16)) * (1 - soft(passed(at, to - 0.2, to)));
  const size = 1 - 0.09 * share;
  return `<g transform="translate(${64 * (1 - size)} ${68 * (1 - size)}) scale(${size})">${art}</g>`;
};

const wide = 51;
const tall = 100;
const places = [35.5, 92.5] as const;

const pairOf = (
  signs: readonly [Sign, Sign],
  colour: string,
  standOf: (index: 0 | 1) => Partial<Stand>,
  more: readonly [Partial<Letter>, Partial<Letter>] = [{}, {}],
  // Whether the first one passes before the other.
  isParted = false,
) => {
  const [first, second] = ([0, 1] as const).map((index) =>
    letter(
      signs[index],
      colour,
      { x: places[index], y: ground, wide, tall, ...standOf(index) },
      more[index],
    ),
  ) as [Letter, Letter];
  return isParted
    ? lettering([second]) + lettering([first])
    : lettering([first, second]);
};

function thanks(): Reaction {
  const length = 2.6;
  const bow = track(length, 0, [
    [0.9, -0.12, { pull: 16, calm: 0.9 }],
    [1.08, 1, { pull: 10, calm: 0.95 }],
    [1.75, 0, { pull: 13, calm: 0.5 }],
  ]);
  const art = (at: number) =>
    pairOf(
      ["感", "謝"],
      azuki,
      (index) => {
        const deep = bow(at - index * 0.05);
        return {
          x: places[index] + (index === 0 ? 24 : 9) * deep,
          bend: -1 * deep,
          waist: 0.1,
          tall: tall * (1 - 0.2 * clamp(deep)),
          wide: wide * (1 - 0.24 * clamp(deep)),
        };
      },
      undefined,
      bow(at) > 0.12,
    );
  return {
    name: "mochi-kansha-word",
    meaning: "感謝",
    beats: [90, ...run(90, 260, 5)],
    draw: (at) => drawnIn(at, 0.86, 2.55, art(at)),
  };
}

function atWork(): Reaction {
  const length = 2.4;
  const from = 0.8;
  const busy = track(length, 0, [
    [from, 1, firm],
    [2.0, 0, firm],
  ]);
  const beatsPerSecond = 3.333;
  const art = (at: number) => {
    const turn = (at - from) * beatsPerSecond * 2 * Math.PI;
    const work = clamp(busy(at));
    // High for long, down in an instant.
    const up = (late: number) =>
      work * (1 - Math.abs(Math.cos(turn / 2 + late)) ** 5);
    const [left, right] = [up(0), up(Math.PI / 2)];
    const hit = work - Math.min(left, right);
    const side = left < right ? 1 : -1;
    const top = (index: 0 | 1, high: number): Stand => ({
      x: places[index],
      y: 63 + work * (10 - 11 * high),
      wide: 50,
      tall: 53,
      squash: 1 + work * (0.05 * high - 0.12 * (1 - high)),
      lean: (index === 0 ? 0.1 : -0.1) * work,
    });
    return (
      lettering([
        letter(
          "中",
          ink,
          {
            x: 64 + 2 * side * hit,
            y: 117,
            wide: 58,
            tall: 42,
            squash: 1 - 0.24 * hit,
            lean: 0.14 * side * hit,
          },
          { open: true },
        ),
      ]) +
      lettering([
        letter("対", ink, top(0, left)),
        letter("応", ink, top(1, right)),
      ]) +
      drops(at, from + 0.06, 2.1, 40, 98, 13)
    );
  };
  return {
    name: "mochi-taiouchuu-word",
    meaning: "対応中",
    beats: [80, ...run(80, 240, 4)],
    draw: (at) => drawnIn(at, 0.76, 2.2, art(at)),
  };
}

function checked(): Reaction {
  const length = 2.4;
  const lands = 1.46;
  const off = 1.0;
  const squash = track(length, 1, [
    [0.86, 0.9, firm],
    [off, 1.02, { pull: 20, calm: 0.7 }],
    [lands, 0.76, { pull: 46, calm: 0.8 }],
    [lands + 0.08, 1, { pull: 24, calm: 0.4 }],
  ]);
  const art = (at: number) => {
    const flight = passed(at, off, lands);
    const high = 4 * flight * (1 - flight);
    const body = squash(at);
    const top = 78 + (1 - body) * 14;
    return (
      lettering(
        (["確", "認"] as const).map((sign, index) =>
          letter(sign, leaf, {
            x: places[index] ?? 0,
            y: top,
            wide: 51,
            tall: 68,
            squash: body,
          }),
        ),
      ) +
      lettering([
        {
          shape: tickShape,
          colour: leaf,
          thick: 7,
          open: true,
          stand: {
            x: 65,
            y: 115 - 32 * high,
            wide: 52 * (1 + 0.2 * high),
            tall: 32 * (1 + 0.2 * high),
            squash: flight > 0 && flight < 1 ? 1.06 : mix(1, body, 0.8),
            lean: 0.25 * Math.sin(flight * Math.PI * 2),
          },
        },
      ])
    );
  };
  return {
    name: "mochi-kakunin-word",
    meaning: "確認しました",
    beats: [86, ...run(86, 230, 4), 10],
    draw: (at) => drawnIn(at, 0.84, 1.9, art(at)),
  };
}

function understood(): Reaction {
  const length = 2.4;
  const body = track(length, 1, [
    [0.8, 0.74, { pull: 12, calm: 0.9 }],
    [1.3, 1.02, { pull: 34, calm: 0.55 }],
    [1.44, 1, { pull: 30, calm: 0.4 }],
  ]);
  const droop = track(length, 0, [
    [0.8, 1, { pull: 11, calm: 0.9 }],
    [1.3, 0, { pull: 34, calm: 0.5 }],
  ]);
  const nod = track(length, 0, [
    [1.72, 1, { pull: 24, calm: 0.8 }],
    [1.92, 0, { pull: 26, calm: 0.75 }],
  ]);
  const art = (at: number) => {
    const shut = clamp(Math.max(droop(at) * 1.4, nod(at) * 1.3));
    return (
      pairOf(
        ["了", "解"],
        indigo,
        (index) => ({
          squash: body(at - index * 0.04),
          bend:
            (index === 0 ? 0.55 : 0.4) * droop(at) -
            0.36 * nod(at - index * 0.03),
          waist: 0.2,
          x: places[index] - 13 * droop(at) + (index === 0 ? 11 : 5) * nod(at),
        }),
        [
          {
            open: true,
            eyes: {
              x: 0.06,
              y: 0.945,
              apart: 0.3,
              form: {
                wide: 4.8,
                over: mix(3.2, -0.4, shut),
                under: mix(3.2, 1.8, shut),
              },
            },
          },
          {},
        ],
        droop(at) > 0.12,
      ) +
      spark(
        116,
        15,
        12 * Math.sin(Math.PI * passed(at, 1.38, 1.76)),
        kinako.dough,
        kinako.edge,
      )
    );
  };
  return {
    name: "mochi-ryoukai-word",
    meaning: "了解",
    beats: [80, ...run(80, 228, 4), 12],
    draw: (at) => drawnIn(at, 0.78, 2.3, art(at)),
  };
}

function best(): Reaction {
  const length = 2.6;
  const leap = 1.12;
  const lands = 1.66;
  const body = track(length, 1, [
    [0.8, 0.58, { pull: 17, calm: 0.9 }],
    [leap - 0.03, 1.12, { pull: 30, calm: 0.7 }],
    [leap + 0.24, 0.92, { pull: 18, calm: 0.8 }],
    [lands - 0.02, 0.64, { pull: 42, calm: 0.9 }],
    [lands + 0.1, 1, { pull: 24, calm: 0.36 }],
  ]);
  const art = (at: number) => {
    const glow = passed(at, leap + 0.12, lands + 0.42);
    const shine = Math.sin(Math.PI * glow) ** 0.6;
    const small = aloft(at, leap, lands);
    return (
      pairOf(
        ["最", "高"],
        ink,
        (index) => {
          const own = at - index * 0.07;
          const flight = passed(own, leap, lands);
          return {
            y: ground - 21 * 4 * flight * (1 - flight),
            tall: tall * (1 - 0.26 * small),
            wide: wide * (1 - 0.12 * small),
            squash: body(own),
            lean: (index === 0 ? -0.06 : 0.06) * small,
          };
        },
        [
          { dye: kinako, thick: 1.4 },
          { dye: kinako, thick: 1.4 },
        ],
      ) +
      [
        { x: 10, y: 28, size: 10 },
        { x: 118, y: 20, size: 11 },
        { x: 64, y: 118, size: 9 },
        { x: 12, y: 116, size: 7 },
        { x: 116, y: 114, size: 8 },
      ]
        .map(({ x, y, size }) =>
          spark(
            64 + (x - 64) * mix(0.8, 1, soft(glow * 3)),
            y,
            size * shine,
            "#fff3c9",
            kinako.edge,
          ),
        )
        .join("")
    );
  };
  return {
    name: "mochi-saikou-word",
    meaning: "最高",
    beats: [80, ...run(80, 248, 4), 12],
    draw: (at) => drawnIn(at, 0.78, 2.3, art(at)),
  };
}

// In the air it is a little smaller, so that it has room to leap.
const aloft = (at: number, leap: number, lands: number) =>
  soft(passed(at, leap - 0.3, leap)) *
  (1 - soft(passed(at, lands, lands + 0.3)));

export const wording: readonly Reaction[] = [
  thanks(),
  atWork(),
  checked(),
  understood(),
  best(),
];
