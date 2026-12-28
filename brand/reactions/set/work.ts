import { act, firm, lively, quick } from "../act";
import { white, yomogi } from "../dyes";
import { sway, swell, within } from "../moves";
import { passed, soft } from "../springs";
import { drops, keyboard } from "../things";

// How the work stands.
export const work = [
  // Types with both hands, low at the keys, and its head goes along.
  act({
    name: "taiouchuu",
    meaning: "対応中",
    word: ["対応", "中"],
    dye: white,
    takes: 1.3,
    size: 104,
    moves: {
      squash: [[0.03, 1.12, firm]],
      faceY: [[0.05, 0.14, firm]],
      brow: [
        [0.1, 0.4, firm],
        [1.1, 0, firm],
      ],
    },
    also: { keys: [[0.03, 1, { pull: 28, calm: 0.7 }]] },
    draw: ({ at, pose, also }) => {
      const keys = within(also("keys"), 1.08);
      const typing = keys * Math.sign(sway(at, 6.2));
      return {
        pose: {
          squash: pose.squash + 0.035 * sway(at, 6.2) * keys,
          faceX: 0.05 * sway(at, 1.6) * keys,
        },
        before: keyboard(keys, 122.6),
        nubs: ([-1, 1] as const).map((side) => ({
          x: side * 21 + 5 * sway(at, 1.6),
          y: 16 + (typing * side > 0 ? 7 : 0),
          wide: 22 * keys,
          tall: 17 * keys,
        })),
        over: drops(at, { from: 0.2, to: 1.2, aside: 34, height: 58, far: 18 }),
      };
    },
  }),
  // Comes up over the lower edge and looks from one end to the other.
  act({
    name: "mitemasu",
    meaning: "見てます",
    word: ["見て", "ます"],
    dye: white,
    takes: 1.36,
    size: 112,
    moves: {
      lift: [
        [0.02, -76, { pull: 20, calm: 1 }],
        [0.3, -34, { pull: 22, calm: 0.5 }],
      ],
      faceY: [[0.06, 0.2, firm]],
      eyes: [[0.2, 1.4, firm]],
      faceX: [
        [0.46, -0.13, { pull: 24, calm: 1 }],
        [0.78, 0.13, { pull: 17, calm: 1 }],
        [1.12, 0, firm],
      ],
    },
    also: { hands: [[0.28, 1, { pull: 28, calm: 0.6 }]] },
    draw: ({ at, also }) => {
      const hands = within(also("hands"), 1.1);
      return {
        pose: { lids: swell(at, 0.7, 0.82) },
        over: ([-1, 1] as const)
          .map(
            (side) =>
              `<ellipse cx="${64 + side * 46}" cy="${121 - 6 * hands}" rx="${11 * hands}" ry="${9 * hands}" fill="${white.dough}" stroke="${white.edge}" stroke-width="2.4"/>`,
          )
          .join(""),
      };
    },
  }),
  // One roll over the ground, and both arms fly up.
  act({
    name: "kanryou",
    meaning: "完了",
    word: ["完了"],
    dye: yomogi,
    takes: 1.36,
    size: 78,
    moves: {
      x: [
        [0.03, 17, firm],
        [0.26, 0, { pull: 9, calm: 1 }],
      ],
      squash: [
        [0.05, 0.86, firm],
        [0.24, 1, firm],
        [0.74, 0.76, quick],
        [0.84, 1.2, lively],
      ],
      joy: [[0.78, 1, firm]],
      cheer: [[0.82, 1, firm]],
      blush: [[0.8, 1, firm]],
    },
    also: { arms: [[0.82, 1, { pull: 30, calm: 0.45 }]] },
    draw: ({ at, also }) => ({
      pose: { roll: -2 * Math.PI * soft(passed(at, 0.22, 0.74)) },
      arms: ([-1, 1] as const).map((side) => ({
        from: [side * 0.38, 0.5],
        over: [side * 0.62, 0.8],
        to: [side * 0.66, 1.24],
        out: also("arms"),
        thick: 14,
      })),
    }),
  }),
];
