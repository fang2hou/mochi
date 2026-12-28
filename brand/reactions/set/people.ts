import { act, firm, lively, quick } from "../act";
import { kinako, rose, sakura } from "../dyes";
import { beat, leap, sway, swell, within } from "../moves";
import { passed } from "../springs";
import { blanket, confetti, cup, drops, rays, spark, tears } from "../things";

// What one says to each other.
export const people = [
  // Presses itself flat and flies up with sparks around it.
  act({
    name: "saikou",
    meaning: "最高",
    word: ["最高"],
    dye: kinako,
    takes: 1.3,
    size: 80,
    moves: {
      squash: [
        [0.03, 0.5, { pull: 22, calm: 0.9 }],
        [0.28, 1.34, { pull: 34, calm: 0.6 }],
        [0.56, 1.02, firm],
        [0.88, 0.66, quick],
        [1, 1.1, lively],
      ],
      joy: [[0.26, 1, quick]],
      cheer: [[0.28, 1, firm]],
      blush: [[0.28, 1, firm]],
    },
    also: {
      arms: [
        [0.32, 1, { pull: 26, calm: 0.5 }],
        [0.7, 0, firm],
      ],
    },
    draw: ({ at, also }) => ({
      pose: { lift: leap(at, 0.28, 0.9, 42) },
      arms: ([-1, 1] as const).map((side) => ({
        from: [side * 0.4, 0.46],
        over: [side * 0.56, 0.6],
        to: [side * 0.64, 0.84],
        out: also("arms"),
        thick: 13,
      })),
      over:
        spark(17, 86, 13 * swell(at, 0.36, 0.86)) +
        spark(110, 80, 15 * swell(at, 0.44, 0.96)) +
        spark(86, 108, 10 * swell(at, 0.52, 1)) +
        spark(42, 112, 9 * swell(at, 0.58, 1.06)),
    }),
  }),
  // Claps, and its whole body claps along.
  act({
    name: "sasuga",
    meaning: "さすがです",
    word: ["さす", "が"],
    dye: kinako,
    takes: 1.3,
    size: 102,
    moves: {
      squash: [[0.03, 1.14, firm]],
      faceY: [[0.05, 0.16, firm]],
      joy: [[0.12, 1, firm]],
      cheer: [[0.14, 1, firm]],
      blush: [[0.1, 1, firm]],
    },
    also: { hands: [[0.05, 1, { pull: 28, calm: 0.6 }]] },
    draw: ({ at, pose, also }) => {
      const hands = within(also("hands"), 1.1);
      const open = beat(at - 0.12, 4.2);
      return {
        pose: { squash: pose.squash - 0.07 * (1 - open) * hands },
        nubs: ([-1, 1] as const).map((side) => ({
          x: side * (7 + 20 * open),
          y: 19,
          wide: 15 * hands,
          tall: 29 * hands,
          turn: side * (6 + 26 * open),
        })),
        over: rays(
          64,
          72,
          48,
          48 + 11 * (1 - open) * hands,
          [-72, -50, 50, 72],
        ),
      };
    },
  }),
  // Holds out a cup of tea.
  act({
    name: "otsukare",
    meaning: "お疲れ様です",
    word: ["お疲", "れ様"],
    dye: sakura,
    takes: 1.36,
    size: 90,
    cheek: rose,
    moves: {
      x: [[0.05, -13, firm]],
      squash: [
        [0.03, 1.12, firm],
        [0.5, 0.96, firm],
        [0.86, 1.1, firm],
      ],
      faceY: [
        [0.04, 0.08, firm],
        [0.5, -0.04, firm],
        [0.86, 0.08, firm],
      ],
      joy: [[0.42, 1, firm]],
      blush: [[0.1, 1, firm]],
    },
    also: { cup: [[0.12, 1, { pull: 24, calm: 0.5 }]] },
    draw: ({ at, also }) => {
      const share = within(also("cup"), 1.12);
      return {
        over: cup(101, 97, 0.9 * share, at),
        nubs: [
          { x: 27, y: 18, wide: 17 * share, tall: 19 * share, turn: 30 },
          { x: 38, y: 7, wide: 34 * share, tall: 14 * share },
        ],
      };
    },
  }),
  // Crouches and goes off like a cracker.
  act({
    name: "iwai",
    meaning: "おめでとうございます",
    word: ["祝"],
    dye: kinako,
    takes: 1.4,
    size: 84,
    moves: {
      squash: [
        [0.03, 0.56, { pull: 20, calm: 0.9 }],
        [0.3, 1.24, { pull: 32, calm: 0.34 }],
      ],
      strain: [
        [0.06, 1, quick],
        [0.29, 0, { pull: 50, calm: 1 }],
      ],
      joy: [[0.3, 1, quick]],
      cheer: [[0.3, 1, firm]],
      blush: [[0.1, 1, firm]],
    },
    draw: ({ at, pose }) => ({
      pose: {
        lean: 0.16 * sway(at - 0.5, 1.7) * passed(at, 0.5, 0.6),
        lift: pose.lift + leap(at, 0.3, 0.52, 10),
      },
      over: confetti(passed(at, 0.3, 1.36), 64, 50),
    }),
  }),
  // Swings both arms from side to side, as those do who cheer a team on.
  act({
    name: "ouen",
    meaning: "応援しています",
    word: ["応援"],
    dye: kinako,
    takes: 1.36,
    size: 78,
    moves: {
      squash: [[0.04, 1.16, firm]],
      brow: [
        [0.08, 0.5, firm],
        [1.16, 0, firm],
      ],
      cheer: [[0.1, 1, firm]],
      blush: [[0.1, 1, firm]],
    },
    also: {
      arms: [[0.06, 1, { pull: 26, calm: 0.6 }]],
      side: [
        [0.1, 1, { pull: 17, calm: 0.6 }],
        [0.4, -1, { pull: 17, calm: 0.6 }],
        [0.7, 1, { pull: 17, calm: 0.6 }],
        [1, -1, { pull: 17, calm: 0.6 }],
        [1.24, 0, firm],
      ],
    },
    draw: ({ also }) => {
      const side = also("side");
      return {
        pose: { lean: 0.17 * side, x: -6 * side },
        arms: ([-1, 1] as const).map((hand) => ({
          from: [hand * 0.38, 0.5],
          over: [hand * 0.56 + side * 0.08, 0.8],
          to: [hand * 0.46 + side * 0.1, 1.26],
          out: also("arms"),
          thick: 13,
        })),
      };
    },
  }),
  // Tucks itself in with a cloth on its brow and breathes in its sleep.
  act({
    name: "odaijini",
    meaning: "お大事に",
    word: ["お大", "事に"],
    dye: sakura,
    takes: 1.4,
    size: 106,
    cheek: rose,
    moves: {
      squash: [[0.03, 0.96, firm]],
      lids: [[0.06, 1, firm]],
      faceY: [[0.05, 0.16, firm]],
      blush: [[0.05, 1, firm]],
    },
    also: { warm: [[0.08, 1, { pull: 17, calm: 0.8 }]] },
    draw: ({ at, pose, also }) => {
      const warm = within(also("warm"), 1.05);
      const breath = Math.max(sway(at - 0.3, 0.95), -0.3) * warm;
      const top = 121 - pose.size * 0.68 * (pose.squash + 0.09 * breath);
      return {
        pose: {
          squash: pose.squash + 0.09 * breath,
          wonder: 0.5 * within(breath),
        },
        over: `${blanket(warm, 121, 30 + 3 * breath)}<g transform="translate(70 ${top + 6}) rotate(6) scale(${warm})"><path d="M-19 -5Q0 -11 19 -5V6Q0 0 -19 6Z" fill="#dff0fc" stroke="#4f8dbd" stroke-width="2.4"/></g>`,
      };
    },
  }),
  // Rolls from side to side with laughter.
  act({
    name: "wara",
    meaning: "笑",
    word: ["笑"],
    dye: kinako,
    takes: 1.34,
    size: 90,
    moves: {
      strain: [
        [0.05, 1, quick],
        [1.16, 0, quick],
      ],
      cheer: [[0.05, 1, firm]],
      blush: [[0.08, 1, firm]],
      faceY: [[0.05, 0.05, firm]],
    },
    also: {
      roll: [
        [0.06, 0.85, { pull: 13, calm: 0.6 }],
        [0.36, -0.85, { pull: 13, calm: 0.6 }],
        [0.68, 0.85, { pull: 13, calm: 0.6 }],
        [0.98, 0, { pull: 16, calm: 0.8 }],
      ],
    },
    draw: ({ at, pose, also }) => ({
      pose: {
        roll: also("roll"),
        x: 20 * also("roll"),
        squash: pose.squash * (1 + 0.05 * sway(at, 8)),
      },
    }),
  }),
  // Cries whole streams.
  act({
    name: "naki",
    meaning: "泣",
    word: ["泣"],
    dye: sakura,
    takes: 1.34,
    size: 94,
    cheek: rose,
    moves: {
      squash: [[0.05, 0.86, firm]],
      strain: [
        [0.1, 1, quick],
        [1.16, 0, quick],
      ],
      faceY: [[0.05, 0.1, firm]],
      sulk: [[0.03, 1, firm]],
      cheer: [[0.16, 0.8, firm]],
      blush: [[0.05, 1, firm]],
    },
    draw: ({ at, pose }) => ({
      pose: {
        squash: pose.squash + 0.05 * sway(at, 6) * passed(at, 0.1, 0.2),
      },
      over:
        tears(at, passed(at, 0.12, 0.3) - passed(at, 1.08, 1.24)) +
        drops(at, {
          from: 0.26,
          to: 1.16,
          aside: 24,
          height: 98,
          far: 30,
          high: 30,
          every: 0.3,
          size: 6,
        }),
    }),
  }),
  // Shoots up thin with fright, and even its eyes are too large.
  act({
    name: "nanto",
    meaning: "なんと！",
    word: ["なん", "と"],
    dye: kinako,
    takes: 1.24,
    size: 84,
    moves: {
      squash: [
        [0.03, 0.72, quick],
        [0.18, 1.6, { pull: 38, calm: 0.42 }],
        [0.94, 1, firm],
      ],
      eyes: [
        [0.03, 0.8, quick],
        [0.18, 1.5, { pull: 38, calm: 0.5 }],
        [0.98, 1, firm],
      ],
      wonder: [[0.16, 1, quick]],
      faceY: [[0.16, 0.08, firm]],
    },
    draw: ({ at }) => ({
      pose: {
        x: 1.6 * sway(at, 13) * (at > 0.3 && at < 0.9 ? 1 : 0),
        lift: leap(at, 0.18, 0.4, 5),
      },
      over: rays(
        64,
        66,
        40,
        40 + 16 * swell(at, 0.2, 0.7),
        [-100, -74, -48, 48, 74, 100],
      ),
    }),
  }),
];
