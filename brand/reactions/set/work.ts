import { act, firm, lively, quick } from "../act";
import { mikan, white, yomogi } from "../dyes";
import { atRest, type Body } from "../mochi";
import { leap, sway, swell, within } from "../moves";
import { mix, passed, soft } from "../springs";
import { drops, keyboard, lens } from "../things";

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
  // Follows a trail with a glass, behind which one eye is huge.
  act({
    name: "kakuninchuu",
    meaning: "確認中",
    word: ["確認", "中"],
    dye: white,
    takes: 1.34,
    size: 92,
    moves: {
      squash: [[0.03, 1.1, firm]],
      x: [
        [0.06, -16, { pull: 16, calm: 1 }],
        [0.4, 3, { pull: 9, calm: 1 }],
        [0.98, 0, firm],
      ],
      faceX: [
        [0.06, -0.06, firm],
        [0.4, 0.05, { pull: 9, calm: 1 }],
      ],
      faceY: [[0.05, 0.08, firm]],
    },
    also: { glass: [[0.04, 1, { pull: 28, calm: 0.6 }]] },
    draw: ({ at, pose, also }) => {
      const glass = within(also("glass"), 1.1);
      const x = pose.x + (0.145 + pose.faceX) * pose.size;
      const up = (0.42 + pose.faceY) * pose.size * 0.68 * pose.squash;
      const blink = 1 - 0.85 * swell(at, 0.62, 0.74);
      return {
        nubs: [{ x: x + 27, y: up - 27, wide: 19 * glass, tall: 18 * glass }],
        over: `${lens(64 + x, 121 - up, 19 * glass)}<ellipse cx="${64 + x}" cy="${121 - up}" rx="${8.4 * glass}" ry="${11 * glass * blink}" fill="#3e2c18"/><circle cx="${64 + x + 3}" cy="${121 - up - 4 * blink}" r="${2.7 * glass * blink}" fill="#fff"/>`,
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
  // Leaps, and simply stays up there, blinking.
  act({
    name: "horyuu",
    meaning: "保留",
    word: ["保留"],
    dye: white,
    takes: 1.4,
    size: 84,
    moves: {
      squash: [
        [0.03, 0.7, firm],
        [0.2, 1.24, quick],
        [0.42, 0.96, firm],
      ],
      lift: [[0.2, 40, { pull: 17, calm: 0.8 }]],
      wonder: [[0.24, 0.7, firm]],
      eyes: [[0.24, 1.16, firm]],
    },
    draw: ({ at, pose }) => {
      const hangs = passed(at, 0.42, 0.56);
      const high = within(pose.lift / 40);
      return {
        pose: {
          lift: pose.lift + 3 * sway(at - 0.42, 0.9) * hangs,
          faceX: 0.09 * sway(at - 0.5, 1.1) * hangs,
          lids: swell(at, 0.64, 0.76) + swell(at, 0.84, 0.96),
        },
        before:
          high < 0.1
            ? ""
            : `<ellipse cx="64" cy="118" rx="${25 * high}" ry="${3.6 * high}" fill="${white.shade}" stroke="${white.edge}" stroke-width="1.6"/>`,
      };
    },
  }),
  // The flat of a hand, held right out at you.
  act({
    name: "omachi",
    meaning: "少しお待ちください",
    word: ["お待", "ちを"],
    dye: mikan,
    takes: 1.3,
    size: 90,
    moves: {
      squash: [
        [0.03, 0.84, quick],
        [0.18, 1.08, lively],
      ],
      x: [[0.16, -12, firm]],
      lean: [[0.16, -0.14, firm]],
      faceX: [[0.16, -0.11, firm]],
      faceY: [[0.16, 0.1, firm]],
      brow: [[0.16, -0.8, firm]],
      eyes: [[0.16, 1.1, firm]],
      wonder: [[0.16, 0.6, firm]],
    },
    also: {
      palm: [
        [0.18, 1, { pull: 28, calm: 0.42 }],
        [0.62, 0.86, quick],
        [0.74, 1.04, { pull: 28, calm: 0.42 }],
      ],
    },
    draw: ({ also }) => {
      const palm = within(also("palm"), 1.2);
      const finger = (x: number, y: number, turn: number, tall = 24) => ({
        x: 35 + x * palm,
        y: 18 + y * palm,
        wide: 11.5 * palm,
        tall: tall * palm,
        turn,
      });
      return {
        nubs: [
          finger(-13.5, 31, -14, 22),
          finger(-4.6, 36, -4),
          finger(4.8, 36, 5),
          finger(13.6, 31, 15, 22),
          finger(-21, 14, -58, 20),
          { x: 35, y: 18 + 10 * palm, wide: 40 * palm, tall: 36 * palm },
        ],
      };
    },
  }),
  // Falls into three, and each has its say.
  act({
    name: "kaigichuu",
    meaning: "会議中",
    word: ["会議", "中"],
    dye: white,
    takes: 1.4,
    size: 98,
    moves: { squash: [[0.03, 0.74, { pull: 24, calm: 0.9 }]] },
    also: { apart: [[0.14, 1, { pull: 24, calm: 0.6 }]] },
    draw: ({ at, pose, also }) => {
      const apart = within(also("apart"), 1.1);
      if (apart < 0.04) return {};
      return {
        bodies: [-1, 1, 0].map((side): Body => {
          const turn = 0.36 + (side + 1) * 0.28;
          const says = swell(at, turn, turn + 0.34);
          return {
            pose: {
              ...atRest,
              size: mix(98, side === 0 ? 52 : 45, within(apart)),
              x: side * 36.5 * apart,
              lift: (side === 0 ? 0 : 22) * apart + 9 * says,
              squash: mix(pose.squash, 1.06, within(apart)) + 0.16 * says,
              faceX:
                (side === 0 ? 0.12 * (at > 0.62 ? 1 : -1) : -side * 0.12) *
                within(apart),
              cheer: says,
              eyes: 1.1,
            },
          };
        }),
      };
    },
  }),
  // Hops out of the picture and, after a while, back in from the other side.
  act({
    name: "riseki",
    meaning: "離席",
    word: ["離席"],
    dye: white,
    takes: 1.4,
    size: 84,
    moves: {
      squash: [[0.03, 0.8, quick]],
      joy: [[0.9, 1, firm]],
    },
    draw: ({ at, pose }) => {
      const hop =
        leap(at, 0.12, 0.34, 20) +
        leap(at, 0.38, 0.6, 20) +
        leap(at, 0.84, 1.06, 20) +
        leap(at, 1.1, 1.3, 14);
      const x =
        at < 0.72
          ? 56 * passed(at, 0.12, 0.34) + 70 * passed(at, 0.38, 0.6)
          : -126 + 70 * passed(at, 0.84, 1.06) + 56 * passed(at, 1.1, 1.3);
      return {
        pose: {
          x,
          lift: hop,
          squash: pose.squash + hop / 60,
          lean: 0.22 * within(hop / 12),
          faceX: 0.12 * within(at * 8) * (at < 1.3 ? 1 : 0),
        },
      };
    },
  }),
];
