import type { Dye } from "./dyes";
import type { Reaction } from "./film";
import { type Body, atRest, pictured, type Pose } from "./mochi";
import { clamp, mix, soft, type Spring, type Step, track } from "./springs";
import { set } from "./word";

export const firm: Spring = { pull: 24, calm: 0.8 };
export const lively: Spring = { pull: 24, calm: 0.36 };
export const quick: Spring = { pull: 34, calm: 0.7 };
export const slow: Spring = { pull: 11, calm: 1 };

type Moves = { readonly [part in keyof Pose]?: readonly Step[] };

export interface Moment {
  // Seconds since the word let go.
  readonly at: number;
  readonly pose: Pose;
  // What else moves in this act, by its name.
  readonly also: (name: string) => number;
}

interface Drawn {
  readonly arms?: Body["arms"];
  readonly nubs?: Body["nubs"];
  // More bodies than the one, or others in its place.
  readonly bodies?: readonly Body[];
  // What lies before the body and behind its hands, and what lies over all but the face.
  readonly before?: string;
  readonly over?: string;
  readonly pose?: Partial<Pose>;
}

export interface Act {
  // What one types is `mochi-` and this.
  readonly name: string;
  readonly meaning: string;
  // One row of the word, or two.
  readonly word: readonly string[];
  readonly dye: Dye;
  // For how many seconds it acts before the word comes again.
  readonly takes: number;
  readonly size?: number;
  readonly cheek?: string;
  readonly waist?: number;
  readonly moves: Moves;
  readonly also?: Readonly<Record<string, readonly Step[]>>;
  // When the tick comes out, where that is before the word.
  readonly tickAt?: number;
  readonly draw?: (moment: Moment) => Drawn;
}

// How long the word stands before it lets go, and how long it wobbles when it is back.
const reads = 1.1;
const settles = 0.56;
const most = 47;

// Pictures of 4 hundredths each, and some of 5 where there would be too many.
function beatsOf(seconds: number): readonly number[] {
  const hundredths = Math.round(seconds * 100);
  const count = Math.min(Math.floor(hundredths / 4), most);
  let given = 0;
  return Array.from({ length: count }, (_, index) => {
    const until = Math.round((hundredths * (index + 1)) / count);
    const beat = until - given;
    given = until;
    return beat;
  });
}

// First the word at rest, and then the act that leads back to it.
export function act({
  name,
  meaning,
  word,
  dye,
  takes,
  size = atRest.size,
  cheek,
  waist,
  moves,
  also = {},
  tickAt,
  draw,
}: Act): Reaction {
  const length = reads + takes + settles;
  const later = (steps: readonly Step[], rest: number) =>
    track(length, rest, [
      ...steps.map(([from, to, how]): Step => [reads + from, to, how]),
      [reads + takes, rest, firm],
    ]);
  const rest: Pose = { ...atRest, size };
  const parts = (Object.entries(moves) as [keyof Pose, readonly Step[]][]).map(
    ([part, steps]) => [part, later(steps, rest[part])] as const,
  );
  const more = new Map(
    Object.entries(also).map(([key, steps]) => [key, later(steps, 0)]),
  );
  const share = track(length, 1, [
    [reads, 0, { pull: 27, calm: 0.9 }],
    [reads + takes, 1, { pull: 24, calm: 0.9 }],
  ]);
  const tick =
    tickAt === undefined
      ? undefined
      : track(length, 1, [
          [reads, 0, { pull: 27, calm: 0.9 }],
          [reads + tickAt, 1, { pull: 30, calm: 0.42 }],
        ]);
  const marks = set(word);
  const wobble = track(length, 1, [
    [reads, 1, firm],
    [reads + takes + 0.02, 1.05, { pull: 34, calm: 0.7 }],
    [reads + takes + 0.14, 0.93, { pull: 26, calm: 0.7 }],
    [reads + takes + 0.24, 1, { pull: 28, calm: 0.5 }],
  ]);
  return {
    name: `mochi-${name}`,
    meaning,
    word,
    beats: [reads * 100, ...beatsOf(takes + settles)],
    draw: (now) => {
      const at = now - reads;
      const pose = {
        ...rest,
        ...Object.fromEntries(parts.map(([part, value]) => [part, value(now)])),
      };
      const {
        arms,
        nubs,
        bodies,
        before,
        over,
        pose: changed,
      } = draw?.({ at, pose, also: (key) => more.get(key)?.(now) ?? 0 }) ?? {};
      const covered = share(now);
      const body: Body = {
        pose: { ...pose, ...changed },
        ...(cheek === undefined ? {} : { cheek }),
        ...(waist === undefined ? {} : { waist }),
        ...(arms === undefined ? {} : { arms }),
        ...(nubs === undefined ? {} : { nubs }),
      };
      const fading = (art = "") =>
        art === "" || covered > 0.6
          ? ""
          : `<g opacity="${(1 - soft(covered * 1.8)).toFixed(2)}">${art}</g>`;
      return pictured(
        bodies ?? [body],
        {
          share: covered,
          squash: wobble(now),
          dye,
          marks: marks.map((mark) =>
            tick !== undefined && mark.colour !== undefined
              ? { ...mark, come: tick(now) * mix(0.72, 1, clamp(covered)) }
              : mark,
          ),
        },
        { before: fading(before), over: fading(over) },
      );
    },
  };
}
