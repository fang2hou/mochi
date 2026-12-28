import { act, firm, lively, quick } from "../act";
import { mikan } from "../dyes";
import { atRest, type Body } from "../mochi";
import { sway, swell, within } from "../moves";
import { mix } from "../springs";
import { bubble, drops, hook, rush } from "../things";

// What asks something of the others.
export const asking = [
  // A hook of dough grows over its head, and it is itself the dot of the question.
  act({
    name: "shitsumon",
    meaning: "質問です",
    word: ["質問"],
    dye: mikan,
    takes: 1.36,
    size: 92,
    moves: {
      size: [[0.05, 61, { pull: 20, calm: 0.7 }]],
      squash: [
        [0.05, 0.86, quick],
        [0.2, 1.06, lively],
      ],
      lean: [
        [0.3, 0.2, { pull: 11, calm: 0.7 }],
        [0.72, -0.2, { pull: 11, calm: 0.7 }],
        [1.1, 0, firm],
      ],
      eyes: [[0.1, 1.3, firm]],
      wonder: [[0.14, 1, firm]],
      faceY: [[0.1, 0.07, firm]],
    },
    also: { hook: [[0.14, 1, { pull: 13, calm: 0.7 }]] },
    draw: ({ pose, also }) => ({
      before: hook(64, 66, within(also("hook")), pose.lean * 40),
    }),
  }),
  // Two put their heads together; one whispers, the other nods.
  act({
    name: "soudan",
    meaning: "相談したいです",
    word: ["相談"],
    dye: mikan,
    takes: 1.4,
    size: 98,
    moves: { squash: [[0.03, 0.78, { pull: 24, calm: 0.9 }]] },
    also: {
      apart: [[0.12, 1, { pull: 24, calm: 0.62 }]],
      says: [[0.36, 1, { pull: 26, calm: 0.5 }]],
    },
    draw: ({ at, pose, also }) => {
      const apart = within(also("apart"), 1.1);
      if (apart < 0.04) return {};
      const near = within(apart);
      const whisper = at > 0.4 && at < 1.2 ? 1 : 0;
      const nod = swell(at, 0.66, 0.84) + swell(at, 0.9, 1.08);
      return {
        bodies: ([1, -1] as const)
          .map((side): Body => {
            const speaks = side < 0;
            return {
              pose: {
                ...atRest,
                size: mix(98, 58, near),
                x: side * 33 * apart,
                squash:
                  mix(pose.squash, 1.14, near) -
                  (speaks ? 0 : 0.16 * nod) +
                  (speaks ? 0.04 * sway(at, 5) * whisper : 0),
                lean: side * -0.26 * near,
                faceX: side * -0.13 * near,
                lids: speaks ? 0 : 0.9 * nod,
                cheer: speaks ? whisper * (0.55 + 0.45 * sway(at, 5)) : 0,
                eyes: 1.12,
              },
            };
          })
          .reverse(),
        over: bubble(58, 36, within(also("says"), 1.15), at),
      };
    },
  }),
  // Runs as fast as it can and hardly gets on.
  act({
    name: "shikyuu",
    meaning: "至急お願いします",
    word: ["至急"],
    dye: mikan,
    takes: 1.24,
    size: 82,
    moves: {
      lean: [
        [0.03, -0.2, quick],
        [0.18, 0.55, { pull: 26, calm: 0.6 }],
        [1.06, -0.12, quick],
      ],
      x: [
        [0.03, -8, quick],
        [0.18, -3, lively],
        [1.06, 6, quick],
      ],
      faceX: [[0.14, 0.12, firm]],
      strain: [
        [0.16, 1, quick],
        [1.06, 0, quick],
      ],
      cheer: [[0.18, 0.9, firm]],
      blush: [[0.1, 1, firm]],
    },
    also: {
      runs: [
        [0.18, 1, firm],
        [1.06, 0, firm],
      ],
    },
    draw: ({ at, pose, also }) => {
      const runs = within(also("runs"));
      const step = Math.abs(sway(at, 3.6)) * runs;
      return {
        pose: { lift: 7 * step, squash: pose.squash * (0.84 + 0.2 * step) },
        over:
          rush(at, runs) +
          drops(at, {
            from: 0.26,
            to: 1.1,
            aside: 14,
            height: 56,
            far: 30,
            every: 0.3,
          }),
      };
    },
  }),
];
