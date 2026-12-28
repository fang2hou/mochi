import { act, firm, lively, quick, slow } from "../act";
import { kinako, rose, sakura, sora, yomogi } from "../dyes";
import { leap, sway, swell, within } from "../moves";
import { passed } from "../springs";
import { book, cloud, drops, heart, rays, spark } from "../things";

// What one answers with.
export const answers = [
  // Shoots upright out of its nap and salutes.
  act({
    name: "ryoukai",
    meaning: "了解",
    word: ["了解"],
    dye: sora,
    takes: 1.24,
    size: 98,
    moves: {
      squash: [
        [0.02, 0.62, { pull: 20, calm: 0.9 }],
        [0.24, 1.3, { pull: 32, calm: 0.36 }],
        [0.88, 1.08, { pull: 34, calm: 0.7 }],
        [1.02, 1.28, { pull: 32, calm: 0.5 }],
      ],
      lids: [
        [0.02, 1, firm],
        [0.24, 0, { pull: 40, calm: 0.9 }],
      ],
      faceY: [
        [0.26, 0.06, firm],
        [0.88, -0.08, quick],
        [1.02, 0.06, firm],
      ],
      eyes: [[0.24, 1.12, firm]],
      x: [[0.24, -9, firm]],
    },
    also: { salute: [[0.38, 1, { pull: 30, calm: 0.45 }]] },
    draw: ({ at, also }) => ({
      arms: [
        {
          from: [0.42, 0.34],
          over: [0.98, 0.42],
          to: [0.27, 0.66],
          out: also("salute"),
          thick: 13,
        },
      ],
      over: spark(108, 20, 13 * swell(at, 0.5, 0.92)),
    }),
  }),
  // A tall, polite bow from the waist, a hand on its breast.
  act({
    name: "shouchi",
    meaning: "承知しました",
    word: ["承知"],
    dye: sora,
    takes: 1.3,
    size: 78,
    waist: 0.25,
    moves: {
      squash: [[0.04, 1.6, { pull: 22, calm: 0.7 }]],
      bend: [
        [0.3, -1.05, { pull: 13, calm: 0.9 }],
        [0.84, 0, { pull: 15, calm: 0.7 }],
      ],
      x: [
        [0.3, 17, { pull: 13, calm: 0.9 }],
        [0.84, 0, { pull: 15, calm: 0.7 }],
      ],
      faceX: [
        [0.2, -0.12, firm],
        [0.9, 0, firm],
      ],
      lids: [
        [0.32, 1, firm],
        [0.96, 0, firm],
      ],
    },
    also: { hand: [[0.12, 1, firm]] },
    draw: ({ also }) => ({
      arms: [
        {
          from: [0.36, 0.28],
          over: [0.32, -0.04],
          to: [-0.12, 0.15],
          out: also("hand"),
          thick: 12,
        },
      ],
    }),
  }),
  // Its eyes run along a line, it nods, and out comes the tick.
  act({
    name: "kakunin",
    meaning: "確認しました",
    word: ["確認", "✓"],
    dye: yomogi,
    takes: 1.3,
    size: 110,
    tickAt: 0.5,
    moves: {
      faceX: [
        [0.04, -0.18, { pull: 34, calm: 1 }],
        [0.16, 0.18, { pull: 19, calm: 1 }],
        [0.4, 0, firm],
      ],
      lean: [
        [0.04, -0.17, quick],
        [0.16, 0.17, { pull: 19, calm: 1 }],
        [0.4, 0, firm],
      ],
      faceY: [
        [0.4, -0.06, quick],
        [0.52, 0.16, quick],
      ],
      squash: [
        [0.4, 0.8, { pull: 30, calm: 0.8 }],
        [0.5, 1.1, lively],
        [0.8, 1, firm],
      ],
      eyes: [
        [0.04, 1.3, firm],
        [0.4, 1, firm],
      ],
      joy: [[0.46, 1, firm]],
    },
  }),
  // Two arms make the ring that says it.
  act({
    name: "ok",
    meaning: "OK",
    word: ["OK"],
    dye: yomogi,
    takes: 1.24,
    size: 84,
    moves: {
      squash: [
        [0.03, 0.74, { pull: 24, calm: 0.9 }],
        [0.24, 1.14, lively],
      ],
      joy: [[0.3, 1, firm]],
      cheer: [[0.32, 0.8, firm]],
      lean: [
        [0.56, 0.12, { pull: 16, calm: 0.7 }],
        [0.78, -0.12, { pull: 16, calm: 0.7 }],
        [1, 0, { pull: 16, calm: 0.7 }],
      ],
      blush: [[0.3, 1, firm]],
    },
    also: { ring: [[0.24, 1, { pull: 26, calm: 0.6 }]] },
    draw: ({ also }) => ({
      arms: ([-1, 1] as const).map((side) => ({
        from: [side * 0.4, 0.5],
        over: [side * 0.95, 1.22],
        to: [side * 0.02, 1.5],
        out: also("ring"),
        thick: 12,
      })),
    }),
  }),
  // A thumb goes up, right at the one who reads.
  act({
    name: "iine",
    meaning: "いいね",
    word: ["いい", "ね"],
    dye: kinako,
    takes: 1.2,
    size: 98,
    moves: {
      squash: [
        [0.03, 0.8, { pull: 24, calm: 0.9 }],
        [0.24, 1.12, lively],
      ],
      x: [[0.2, -11, firm]],
      lean: [[0.24, -0.08, lively]],
      joy: [[0.28, 1, firm]],
      cheer: [[0.3, 0.7, firm]],
      blush: [[0.28, 1, firm]],
    },
    also: { thumb: [[0.26, 1, { pull: 27, calm: 0.42 }]] },
    draw: ({ at, also }) => {
      const up = within(also("thumb"), 1.2);
      return {
        nubs: [
          { x: 47, y: 25 + 20 * up, wide: 15 * up, tall: 34 * up, turn: 8 },
          { x: 43, y: 14 + 12 * up, wide: 37 * up, tall: 31 * up, turn: -6 },
        ],
        over: spark(112, 38, 11 * swell(at, 0.4, 0.84)),
      };
    },
  }),
  // One arm goes up high, and up again.
  act({
    name: "sansei",
    meaning: "賛成",
    word: ["賛成"],
    dye: yomogi,
    takes: 1.24,
    size: 88,
    moves: {
      squash: [
        [0.03, 0.72, { pull: 24, calm: 0.9 }],
        [0.22, 1.2, { pull: 28, calm: 0.5 }],
        [0.56, 0.9, { pull: 28, calm: 0.7 }],
        [0.7, 1.22, { pull: 28, calm: 0.45 }],
      ],
      x: [[0.2, -8, firm]],
      cheer: [[0.24, 1, firm]],
      eyes: [[0.22, 1.12, firm]],
    },
    also: {
      arm: [
        [0.22, 1, { pull: 27, calm: 0.45 }],
        [0.56, 0.78, { pull: 28, calm: 0.8 }],
        [0.7, 1.05, { pull: 28, calm: 0.4 }],
      ],
    },
    draw: ({ also }) => ({
      arms: [
        {
          from: [0.34, 0.5],
          over: [0.56, 0.78],
          to: [0.52, 1.22],
          out: also("arm"),
          thick: 16,
        },
      ],
    }),
  }),
  // Holds its fists to its cheeks and hops for joy, nearer and nearer.
  act({
    name: "zehi",
    meaning: "ぜひお願いします",
    word: ["ぜひ"],
    dye: yomogi,
    takes: 1.26,
    size: 84,
    moves: {
      size: [
        [0.2, 92, firm],
        [0.52, 101, firm],
        [0.84, 110, firm],
      ],
      eyes: [[0.06, 1.34, firm]],
      cheer: [[0.16, 1, firm]],
      blush: [[0.1, 1, firm]],
      faceY: [[0.1, 0.1, firm]],
    },
    also: { fists: [[0.06, 1, { pull: 28, calm: 0.6 }]] },
    draw: ({ at, pose, also }) => {
      const fists = within(also("fists"), 1.1);
      const hop =
        leap(at, 0.2, 0.44, 17) +
        leap(at, 0.52, 0.76, 17) +
        leap(at, 0.84, 1.08, 13);
      return {
        pose: { lift: hop, squash: pose.squash * (0.9 + hop / 70) },
        nubs: ([-1, 1] as const).map((side) => ({
          x: side * pose.size * 0.25,
          y: hop + pose.size * 0.16,
          wide: 19 * fists,
          tall: 17 * fists,
          turn: side * 16,
        })),
      };
    },
  }),
  // Looks at you, bows quickly and comes up beaming, with its heart beside it.
  act({
    name: "kansha",
    meaning: "感謝",
    word: ["感謝"],
    dye: sakura,
    takes: 1.32,
    size: 94,
    cheek: rose,
    moves: {
      squash: [
        [0.03, 1.26, firm],
        [0.3, 0.7, { pull: 19, calm: 0.9 }],
        [0.62, 1.2, { pull: 21, calm: 0.42 }],
      ],
      faceY: [
        [0.04, 0.1, firm],
        [0.3, -0.13, { pull: 19, calm: 0.9 }],
        [0.62, 0.05, firm],
      ],
      eyes: [
        [0.04, 1.22, firm],
        [0.3, 1, firm],
      ],
      lids: [
        [0.3, 1, firm],
        [0.6, 0, quick],
      ],
      joy: [[0.6, 1, quick]],
      cheer: [[0.64, 1, firm]],
      blush: [[0.56, 1, firm]],
    },
    also: { heart: [[0.72, 1, { pull: 24, calm: 0.36 }]] },
    draw: ({ at, also }) => {
      const up = within(also("heart"), 1.3);
      return {
        over: heart(
          105,
          46 - 12 * passed(at, 0.72, 1.3),
          15 * up,
          12 + 7 * sway(at, 1.6),
        ),
      };
    },
  }),
  // Shivers with the strain, then all of it melts away in one long breath.
  act({
    name: "tasukaru",
    meaning: "助かります",
    word: ["助か", "る"],
    dye: sakura,
    takes: 1.34,
    size: 88,
    cheek: rose,
    moves: {
      squash: [
        [0.03, 1.24, firm],
        [0.42, 0.54, { pull: 11, calm: 0.62 }],
      ],
      strain: [
        [0.02, 1, quick],
        [0.42, 0, quick],
      ],
      sulk: [
        [0.04, 1, firm],
        [0.42, 0, firm],
      ],
      size: [[0.42, 82, firm]],
      joy: [[0.44, 1, firm]],
      cheer: [[0.5, 0.7, firm]],
      blush: [
        [0.03, 0, firm],
        [0.5, 1, firm],
      ],
    },
    draw: ({ at }) => ({
      pose: { x: 1.7 * sway(at, 12) * (at > 0.04 && at < 0.4 ? 1 : 0) },
      over: [-1, 1]
        .map((side) =>
          cloud(
            64 + side * (26 + 26 * passed(at, 0.52, 1.1)),
            70 - 26 * passed(at, 0.52, 1.1),
            11 * swell(at, 0.52, 1.1),
          ),
        )
        .join(""),
    }),
  }),
  // Leans over in thought, and there it is; two nods.
  act({
    name: "haaku",
    meaning: "把握しました",
    word: ["把握"],
    dye: sora,
    takes: 1.32,
    size: 98,
    moves: {
      lean: [
        [0.04, 0.34, { pull: 14, calm: 0.8 }],
        [0.44, 0, { pull: 30, calm: 0.45 }],
      ],
      faceY: [
        [0.04, 0.12, slow],
        [0.44, 0.05, quick],
      ],
      squash: [
        [0.38, 0.84, quick],
        [0.48, 1.22, { pull: 28, calm: 0.36 }],
      ],
      eyes: [
        [0.04, 0.9, firm],
        [0.46, 1.3, quick],
      ],
      wonder: [
        [0.04, 1, firm],
        [0.7, 0, firm],
      ],
      cheer: [[0.74, 0.5, firm]],
    },
    draw: ({ at, pose }) => {
      const nod = swell(at, 0.78, 0.96) + swell(at, 1, 1.18);
      return {
        pose: {
          squash: pose.squash - 0.2 * nod,
          faceY: pose.faceY - 0.13 * nod,
        },
        over: rays(
          64,
          60,
          50,
          50 + 13 * swell(at, 0.5, 0.84),
          [-52, -26, 0, 26, 52],
        ),
      };
    },
  }),
  // Sinks flat to the ground, trembling, and dares one look.
  act({
    name: "kyoushuku",
    meaning: "恐縮です",
    word: ["恐縮"],
    dye: sakura,
    takes: 1.32,
    size: 92,
    moves: {
      squash: [[0.05, 0.6, { pull: 15, calm: 0.9 }]],
      faceY: [
        [0.05, -0.17, { pull: 15, calm: 0.9 }],
        [0.92, -0.05, firm],
      ],
      brow: [[0.05, -1, firm]],
      sulk: [[0.05, 1, firm]],
      lids: [
        [0.14, 1, firm],
        [0.9, 0, firm],
      ],
      blush: [[0.05, 0, firm]],
    },
    also: { hands: [[0.16, 1, firm]] },
    draw: ({ at, also }) => {
      const hands = within(also("hands"));
      return {
        pose: { x: 1.2 * sway(at, 9) * hands * (at < 0.86 ? 1 : 0) },
        nubs: ([-1, 1] as const).map((side) => ({
          x: side * 27,
          y: 4,
          wide: 27 * hands,
          tall: 14 * hands,
        })),
        over: drops(at, {
          from: 0.2,
          to: 1.24,
          aside: 20,
          height: 78,
          far: 22,
          high: 18,
          every: 0.4,
          size: 5.6,
        }),
      };
    },
  }),
  // Reads line after line, looks up, and there is a light in its eyes.
  act({
    name: "manabi",
    meaning: "勉強になります",
    word: ["学び"],
    dye: sora,
    takes: 1.34,
    size: 102,
    moves: {
      squash: [
        [0.03, 1.16, firm],
        [0.7, 1.28, lively],
      ],
      faceY: [
        [0.03, 0.08, firm],
        [0.7, 0.2, quick],
      ],
      faceX: [
        [0.08, -0.1, firm],
        [0.2, 0.1, { pull: 16, calm: 1 }],
        [0.38, -0.1, { pull: 40, calm: 1 }],
        [0.46, 0.1, { pull: 16, calm: 1 }],
        [0.66, 0, firm],
      ],
      lids: [
        [0.05, 0.45, firm],
        [0.68, 0, quick],
      ],
      eyes: [[0.7, 1.36, quick]],
      cheer: [[0.74, 0.8, firm]],
    },
    also: { book: [[0.05, 1, { pull: 28, calm: 0.6 }]] },
    draw: ({ at, also }) => {
      const open = within(also("book"), 1.1);
      return {
        before: book(64, 119, open),
        nubs: ([-1, 1] as const).map((side) => ({
          x: side * 36,
          y: 13,
          wide: 13 * open,
          tall: 16 * open,
        })),
        over:
          spark(20, 36, 10 * swell(at, 0.72, 1.16)) +
          spark(108, 28, 13 * swell(at, 0.76, 1.24)),
      };
    },
  }),
];
