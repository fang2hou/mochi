// A strip of dough that lies along a line and divides in two: three masses on springs, the end of the first piece, the
// beginning of the second and its end. As long as the two reach over each other they are one body. All of it, the neck,
// the tear and the round ends, follows from where the masses are, so a change of mind goes on from any moment.

export interface Moving {
  readonly at: number;
  readonly speed: number;
}

export interface Dough {
  readonly first: Moving;
  readonly second: Moving;
  readonly end: Moving;
  // From 0 to 1, how far the two ends that face each other are drawn out.
  readonly drawn: Moving;
}

export interface Lengths {
  // Of the body at rest, before it divides.
  readonly closed: number;
  readonly first: number;
  readonly second: number;
  readonly end: number;
}

export type Aim = "closed" | "stretched" | "divided";

interface Spring {
  // In turns of a radian per second.
  readonly pull: number;
  readonly calm: number;
}

// How far the pieces reach over each other where nothing of a neck is seen.
const overlap = 54;
const stretchedBy = 8;
// The neck gets thinner over the last part of the way, so that it never lies where the first piece has its words.
const leavesBefore = 80;
// How much further than its place the first piece is pulled back while the neck holds.
const strain = 11;

const stretching = { pull: 16, calm: 0.72 };
const following = { pull: 15, calm: 0.7 };
const parting = { pull: 15, calm: 0.8 };
const recoiling = { pull: 21, calm: 0.4 };
const returning = { pull: 17.5, calm: 0.94 };
const nearing = { pull: 13, calm: 0.94 };
const touching = { pull: 7, calm: 1 };
const melting = { pull: 17.5, calm: 1 };
const catching = { pull: 34, calm: 1 };
const rounding = { pull: 20, calm: 0.34 };
const pinching = { pull: 34, calm: 1 };

const stepMs = 4;
const longestMs = 64;

const still = (at: number): Moving => ({ at, speed: 0 });

export function resting(aim: Aim, lengths: Lengths): Dough {
  const { closed, first, second, end } = lengths;
  if (aim === "divided")
    return {
      first: still(first),
      second: still(second),
      end: still(end),
      drawn: still(0),
    };
  const to = aim === "closed" ? closed : closed + stretchedBy;
  const from = to - (end - second);
  return {
    first: still(from + overlap),
    second: still(from),
    end: still(to),
    drawn: still(1),
  };
}

// `along` is how fast the place it goes to moves itself.
function sprung(
  { at, speed }: Moving,
  to: number,
  { pull, calm }: Spring,
  seconds: number,
  along = 0,
): Moving {
  const now =
    speed +
    ((to - at) * pull * pull - 2 * calm * pull * (speed - along)) * seconds;
  return { at: at + now * seconds, speed: now };
}

function step(from: Dough, aim: Aim, lengths: Lengths, seconds: number): Dough {
  const goal = resting(aim, lengths);
  const opens = aim === "divided";
  const end = sprung(
    from.end,
    goal.end.at,
    aim === "closed" ? returning : stretching,
    seconds,
  );
  const isTorn = !isJoined(from, lengths.closed / 2);
  const second = sprung(
    from.second,
    goal.second.at,
    opens ? following : isTorn ? nearing : returning,
    seconds,
  );
  const way = clamp(1 - (lengths.second - second.at) / leavesBefore);
  // No further back than this, or a neck left from a way that was broken off would tear before its place.
  const least = second.at - between(-overlap, tearsAt + strain, way * way);
  const isBehind = from.first.at < least;
  const first =
    opens && isTorn
      ? sprung(from.first, lengths.first, recoiling, seconds)
      : opens && way > 0 && !isBehind
        ? sprung(
            from.first,
            Math.max(least, lengths.first - strain),
            parting,
            seconds,
          )
        : sprung(
            from.first,
            opens ? least : second.at + overlap,
            opens ? catching : isTorn ? touching : melting,
            seconds,
            second.speed,
          );
  return {
    first,
    second,
    end,
    drawn:
      opens && isTorn
        ? sprung(from.drawn, 0, rounding, seconds)
        : sprung(from.drawn, 1, pinching, seconds),
  };
}

// In short steps, or a slow frame would throw it out of shape.
export function kneaded(
  from: Dough,
  aim: Aim,
  lengths: Lengths,
  passed: number,
): Dough {
  let dough = from;
  for (let left = Math.min(passed, longestMs); left > 0; left -= stepMs)
    dough = step(dough, aim, lengths, Math.min(left, stepMs) / 1000);
  return dough;
}

const masses = ["first", "second", "end"] as const;

export function rests(dough: Dough, aim: Aim, lengths: Lengths): boolean {
  const goal = resting(aim, lengths);
  const near = (mass: keyof Dough, least: number) =>
    Math.abs(dough[mass].at - goal[mass].at) < least &&
    Math.abs(dough[mass].speed) < least * 20;
  return masses.every((mass) => near(mass, 0.05)) && near("drawn", 0.005);
}

const clamp = (value: number, from = 0, to = 1) =>
  Math.min(Math.max(value, from), to);

export const smooth = (share: number) => {
  const at = clamp(share);
  return at * at * (3 - 2 * at);
};

export interface Outline {
  // The first piece, or the whole body while the two hang together.
  readonly first: string;
  readonly second: string;
}

// The end of a piece that rests is the corner of a button, a squircle over half its height.
const restRound = 4;
const neckRound = 2;
const restSlope = 4;
const neckReach = 32;
const tearsAt = 8;
const thinning = 1.5;
const deepest = -2;
const roundsWithin = 3;
const thinnest = 0.0012;
const nearEnd = 14;
const midStep = 2;

type Point = readonly [x: number, y: number];

const written = ([x, y]: Point) => `${x.toFixed(2)} ${y.toFixed(2)}`;

// Closed and smooth: each point draws the line towards itself, and the line goes through the middle between two.
function smoothPath(points: readonly Point[]): string {
  const middle = (index: number): Point => {
    const [x, y] = points[index] ?? [0, 0];
    const [nextX, nextY] = points[(index + 1) % points.length] ?? [0, 0];
    return [(x + nextX) / 2, (y + nextY) / 2];
  };
  const drawn = points
    .slice(1)
    .concat(points.slice(0, 1))
    .map(
      (point, index) =>
        `Q${written(point)} ${written(middle((index + 1) % points.length))}`,
    );
  return `M${written(middle(0))}${drawn.join("")}Z`;
}

const middleOf = ({ first, second }: Dough) => (first.at + second.at) / 2;

export const isJoined = (dough: Dough, half: number): boolean =>
  neckAt(dough, middleOf(dough), half) > thinnest;

const drawnOf = ({ drawn }: Dough) => clamp(drawn.at, -0.5, 1);

const between = (from: number, to: number, share: number) =>
  from + (to - from) * share;

// The larger of two, rounded where they meet.
function rounded(one: number, other: number, room: number): number {
  const near = Math.max(1 - Math.abs(one - other) / room, 0);
  return Math.max(one, other) + (near ** 3 * room) / 6;
}

// How much of the height is there between the two pieces, before the root that makes the ends round. Below 0 there is
// nothing: a neck gets thinner, meets in two tips when it is 0, and the tips draw back when it falls.
function neckAt(dough: Dough, x: number, half: number): number {
  const { first, second } = dough;
  const drawn = drawnOf(dough);
  const away = Math.min(Math.abs(x - middleOf(dough)) / neckReach, 1);
  const parted =
    Math.max(second.at - first.at + overlap, 0) / (overlap + tearsAt);
  const neck = 1 - parted ** thinning * (1 - away * away) ** 3;
  const endAt = (outside: number) =>
    1 - Math.max(outside / half + 1, 0) ** restSlope;
  const ends = rounded(
    endAt(x - first.at),
    endAt(second.at - x),
    Math.max(drawn * roundsWithin, 0.001),
  );
  return between(Math.max(ends, deepest), neck, drawn);
}

// `half` is half the height of the strip, whose middle line is at 0.
export function outlineOf(dough: Dough, half: number): Outline {
  const end = dough.end.at;
  const middle = middleOf(dough);
  const drawn = drawnOf(dough);
  const round = between(restRound, neckRound, Math.max(drawn, 0));
  // What is drawn out gets thinner, and what is pushed together thicker; the piece in front swells before it leaves.
  const speed = Math.tanh(dough.end.speed / 900);
  const swells = smooth((dough.second.at - dough.first.at + 40) / 40) * drawn;
  const firstHalf = half - 1.3 * Math.max(speed, 0);
  const secondHalf = half + 1.1 * swells + 0.5 * Math.max(speed, 0);
  const cap = (inside: number) =>
    (1 - (1 - clamp(inside / half)) ** restRound) ** (1 / restRound);
  const halfAt = (x: number) =>
    between(firstHalf, secondHalf, smooth((x - middle) / (half * 3) + 0.5)) *
    Math.min(
      cap(x),
      cap(end - x),
      Math.max(neckAt(dough, x, half), 0) ** (1 / round),
    );

  // Where the tip of a torn end is, seen from the piece.
  const tipFrom = (body: number) => {
    let inside = body;
    let outside = middle;
    for (let halving = 0; halving < 24; halving++) {
      const at = (inside + outside) / 2;
      if (neckAt(dough, at, half) > 0) inside = at;
      else outside = at;
    }
    return inside;
  };

  const pieceOf = (from: number, to: number, neck?: number) => {
    const length = Math.min(half, (to - from) / 2);
    const places = Array.from({ length: nearEnd + 1 }, (_, index) => {
      const share = index / nearEnd;
      return length * share ** 3.4;
    });
    const xs = places.flatMap((place) => [from + place, to - place]);
    for (let x = from + length + midStep; x < to - length; x += midStep)
      xs.push(x);
    if (neck !== undefined)
      for (const away of [0, 0.35, 0.8, 1.4, 2.2, 3.2])
        for (const x of [neck - away, neck + away])
          if (x > from + 1 && x < to - 1) xs.push(x);
    xs.sort((one, other) => one - other);
    const upper = xs.map((x): Point => [x, -halfAt(x)]);
    const lower = upper
      .slice(1, -1)
      .map(([x, y]): Point => [x, -y])
      .toReversed();
    return smoothPath([...upper, ...lower]);
  };

  if (isJoined(dough, half))
    return { first: pieceOf(0, end, middle), second: "" };
  return {
    first: pieceOf(0, tipFrom(dough.first.at - half)),
    second: pieceOf(tipFrom(dough.second.at + half), end),
  };
}
