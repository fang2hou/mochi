import { water } from "./dyes";
import { clamp } from "./springs";

// One picture for each `step` hundredths of a second.
export const run = (from: number, to: number, step: number) =>
  Array.from({ length: Math.round((to - from) / step) }, () => step);

// Drops that fly off somebody at work, to one side and to the other.
export const drops = (
  at: number,
  from: number,
  to: number,
  aside = 26,
  height = 58,
  far = 24,
) =>
  [
    { late: 0, side: -1, high: 24 },
    { late: 0.17, side: 1, high: 24 },
  ]
    .map(({ late, side, high }) => {
      const every = 0.34;
      const begun =
        from + late + Math.floor((at - from - late) / every) * every;
      const share = (at - begun) / every;
      if (begun < from || begun + every > to + 0.06) return "";
      const x = 64 + side * (aside + far * share);
      const y = height - high * 4 * share * (0.8 - share);
      // Its tip is behind.
      const turn =
        (Math.atan2(-side * far, -high * 4 * (0.8 - 2 * share)) * 180) /
        Math.PI;
      const r = 6.4 * Math.sin(Math.PI * clamp(share * 0.94 + 0.06)) ** 0.5;
      const spot = (across: number, up: number) =>
        `${(across * r).toFixed(2)} ${(up * r).toFixed(2)}`;
      return `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${turn.toFixed(1)})" d="M${spot(0, -2)}C${spot(0.3, -1.2)} ${spot(1, -0.6)} ${spot(1, 0.1)}C${spot(1, 1.35)} ${spot(-1, 1.35)} ${spot(-1, 0.1)}C${spot(-1, -0.6)} ${spot(-0.3, -1.2)} ${spot(0, -2)}Z" fill="${water.dough}" stroke="${water.edge}" stroke-width="2"/>`;
    })
    .join("");

export const spark = (
  x: number,
  y: number,
  size: number,
  colour: string,
  edge: string,
) => {
  if (size < 0.6) return "";
  const near = (size * 0.2).toFixed(2);
  const far = size.toFixed(2);
  return `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)})" d="M0 -${far}Q${near} -${near} ${far} 0Q${near} ${near} 0 ${far}Q-${near} ${near} -${far} 0Q-${near} -${near} 0 -${far}Z" fill="${colour}" stroke="${edge}" stroke-width="2"/>`;
};
