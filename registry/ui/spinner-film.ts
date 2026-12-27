// The dough of the spinner as a film. Pulled long it is thin, gathered it is thick, and no browser moves the length or
// the width of a line without painting it anew. So its pictures lie side by side in rows, painted once, and a transform
// goes from one to the next. What is even in the way of the dough is left to the turn, which is as smooth as the screen.
export const centre = 12;
const radius = 9;
// Turned by any angle, no corner of a picture reaches the one beside it.
const pitch = 30;
const perRow = 9;
const rows = 6;
const count = perRow * rows;

export const filmBox = `0 0 ${(perRow + 1) * pitch} ${rows * pitch}`;

interface Pose {
  // In hundredths of the round, from three o'clock on.
  readonly from: number;
  readonly long: number;
  readonly thick: number;
}

const gathered: Pose = { from: 0, long: 9, thick: 3.8 };
const pulled: Pose = { from: 4, long: 46, thick: 2.3 };
const gatheredAgain: Pose = { ...gathered, from: 50 };
const pullShare = 0.48;
const still: Pose = { from: 0, long: 34, thick: 2.6 };

type Curve = readonly [x1: number, y1: number, x2: number, y2: number];
const pulling: Curve = [0.5, 0, 0.3, 1];
const gathering: Curve = [0.5, 0, 0.25, 1];

function eased([x1, y1, x2, y2]: Curve, time: number): number {
  const at = (first: number, second: number, turn: number) =>
    3 * first * turn * (1 - turn) ** 2 +
    3 * second * turn ** 2 * (1 - turn) +
    turn ** 3;
  let low = 0;
  let high = 1;
  for (let round = 0; round < 40; round++) {
    const middle = (low + high) / 2;
    if (at(x1, x2, middle) < time) low = middle;
    else high = middle;
  }
  return at(y1, y2, low);
}

export function poseAt(share: number): Pose {
  const isPulled = share < pullShare;
  const [before, after] = isPulled
    ? [gathered, pulled]
    : [pulled, gatheredAgain];
  const passed = isPulled
    ? eased(pulling, share / pullShare)
    : eased(gathering, (share - pullShare) / (1 - pullShare));
  const between = (name: keyof Pose) =>
    before[name] + (after[name] - before[name]) * passed;
  return {
    from: between("from") - gatheredAgain.from * share,
    long: between("long"),
    thick: between("thick"),
  };
}

const short = (value: number) => Number(value.toFixed(2)).toString();

function outlineOf({ from, long, thick }: Pose, left: number, top: number) {
  const point = (hundredths: number, away: number) => {
    const angle = (hundredths / 100) * Math.PI * 2;
    return `${short(left + centre + away * Math.cos(angle))} ${short(top + centre + away * Math.sin(angle))}`;
  };
  const half = thick / 2;
  const outer = radius + half;
  const inner = radius - half;
  const cap = `A${short(half)} ${short(half)} 0 0 1 `;
  return (
    `M${point(from, outer)}` +
    `A${short(outer)} ${short(outer)} 0 0 1 ${point(from + long, outer)}` +
    `${cap}${point(from + long, inner)}` +
    `A${short(inner)} ${short(inner)} 0 0 0 ${point(from, inner)}` +
    `${cap}${point(from, outer)}Z`
  );
}

// At the end of each row stands the first picture of the next one, so the way back to the left is never seen. The last
// row needs none, and there stands the one for who wants no motion.
export function filmPath(): string {
  const pictures = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: perRow + 1 }, (_, column) => {
      const index = row * perRow + column;
      return outlineOf(
        index === count ? still : poseAt(index / count),
        column * pitch,
        row * pitch,
      );
    }),
  );
  return pictures.flat().join("");
}
