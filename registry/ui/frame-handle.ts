// The numbers of a frame that is drawn by hand. Nothing here knows the page.

// So near to a common size the frame stays there, and up to so far it is on its way in or out.
const heldPx = 4;
const pulledPx = 12;

// A common size catches softly: the frame comes to it early and leaves it late, and never leaps.
export function caught(wanted: number, sizes: readonly number[]): number {
  for (const size of sizes) {
    const off = Math.abs(wanted - size);
    if (off >= pulledPx) continue;
    const rest = Math.max(0, off - heldPx) * (pulledPx / (pulledPx - heldPx));
    return size + Math.sign(wanted - size) * rest;
  }
  return wanted;
}

// How far the edge under the hand goes with each pixel of size: a frame in the middle of its room grows at both ends.
export function followed(edgeBy: number, sizeBy: number): number {
  const share = sizeBy === 0 ? 1 : edgeBy / sizeBy;
  return Math.abs(share) < 0.25 ? 1 : share;
}

const steps = 24;

type Point = readonly [x: number, y: number];

const written = (points: readonly Point[]) =>
  points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L");

export interface CornerLine {
  readonly line: string;
  // Goes once around the line, for the focus.
  readonly ring: string;
}

// The middle piece of a line that runs outside a round corner, in a square whose far corner is that of the line.
// `power` is 4 for a squircle and 2 for a circle.
export function cornerLine(
  side: number,
  radius: number,
  power: number,
  reach: number,
  ringAway: number,
): CornerLine {
  const middle = Math.PI / 4;
  const spread = Math.min(reach / (2 * radius), middle);
  const along = (away: number) =>
    Array.from({ length: steps + 1 }, (_, step): Point => {
      const angle = middle + spread * ((2 * step) / steps - 1);
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      const out = radius / (x ** power + y ** power) ** (1 / power);
      // Straight away from the curve there.
      const [across, down] = [x ** (power - 1), y ** (power - 1)];
      const share = away / Math.hypot(across, down);
      return [
        side - radius + out * x + share * across,
        side - radius + out * y + share * down,
      ];
    });
  const end = (points: readonly Point[]) =>
    `A${ringAway} ${ringAway} 0 0 1 ${written(points.slice(0, 1))}`;
  const outer = along(ringAway);
  const inner = along(-ringAway).reverse();
  return {
    line: `M${written(along(0))}`,
    ring: `M${written(outer)}${end(inner)}L${written(inner)}${end(outer)}Z`,
  };
}
