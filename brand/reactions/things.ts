import { ink, kinako, mikan, rose, water, white } from "./dyes";
import { clamp } from "./springs";

// The few things a body cannot say by itself. Each is drawn as it is at one moment, and not at all where it has no size.

const n = (value: number) => value.toFixed(2);
const at = (x: number, y: number, turn = 0) =>
  `transform="translate(${n(x)} ${n(y)}) rotate(${n(turn)})"`;

// A drop whose tip points where `turn` says, upwards by itself.
export const drop = (x: number, y: number, size: number, turn = 0) => {
  if (size < 0.8) return "";
  const spot = (across: number, up: number) =>
    `${n(across * size)} ${n(up * size)}`;
  return `<path ${at(x, y, turn)} d="M${spot(0, -2)}C${spot(0.3, -1.2)} ${spot(1, -0.6)} ${spot(1, 0.1)}C${spot(1, 1.35)} ${spot(-1, 1.35)} ${spot(-1, 0.1)}C${spot(-1, -0.6)} ${spot(-0.3, -1.2)} ${spot(0, -2)}Z" fill="${water.fill}" stroke="${water.edge}" stroke-width="2"/>`;
};

interface Fountain {
  readonly from: number;
  readonly to: number;
  // How far from the middle they begin, how high, and how far they fly.
  readonly aside: number;
  readonly height: number;
  readonly far: number;
  readonly high?: number;
  readonly every?: number;
  readonly size?: number;
}

// Drops that fly off to one side and to the other in turn.
export const drops = (
  now: number,
  {
    from,
    to,
    aside,
    height,
    far,
    high = 24,
    every = 0.34,
    size = 6.4,
  }: Fountain,
) =>
  [-1, 1]
    .map((side) => {
      const late = side > 0 ? every / 2 : 0;
      const begun =
        from + late + Math.floor((now - from - late) / every) * every;
      const share = (now - begun) / every;
      if (begun < from || begun + every > to + 0.06) return "";
      // Its tip is behind.
      const turn =
        (Math.atan2(-side * far, -high * 4 * (0.8 - 2 * share)) * 180) /
        Math.PI;
      return drop(
        64 + side * (aside + far * share),
        height - high * 4 * share * (0.8 - share),
        size * Math.sin(Math.PI * clamp(share * 0.94 + 0.06)) ** 0.5,
        turn,
      );
    })
    .join("");

export const spark = (
  x: number,
  y: number,
  size: number,
  { dough, edge } = kinako,
) => {
  if (size < 0.8) return "";
  const near = n(size * 0.2);
  const far = n(size);
  return `<path ${at(x, y)} d="M0 -${far}Q${near} -${near} ${far} 0Q${near} ${near} 0 ${far}Q-${near} ${near} -${far} 0Q-${near} -${near} 0 -${far}Z" fill="${dough}" stroke="${edge}" stroke-width="2"/>`;
};

export const heart = (x: number, y: number, size: number, turn = 0) =>
  size < 1
    ? ""
    : `<path ${at(x, y, turn)} d="M0 ${n(size)}C${n(-size * 1.5)} ${n(-size * 0.1)} ${n(-size * 0.8)} ${n(-size * 1.15)} 0 ${n(-size * 0.4)}C${n(size * 0.8)} ${n(-size * 1.15)} ${n(size * 1.5)} ${n(-size * 0.1)} 0 ${n(size)}Z" fill="${rose}" stroke="#c4635c" stroke-width="2"/>`;

// Seen from the front it is no more than a bar with a row of keys.
export function keyboard(share: number, foot: number): string {
  if (share < 0.1) return "";
  const [wide, tall] = [100 * share, 16 * share];
  const keys = Array.from(
    { length: 9 },
    (_, index) => 64 + ((index - 4) * 9.8 - 3) * share,
  )
    .map(
      (x) =>
        `<rect x="${n(x)}" y="${n(foot - tall + 3.6 * share)}" width="${n(6 * share)}" height="${n(4.6 * share)}" rx="1.4" fill="${white.shade}"/>`,
    )
    .join("");
  return `<rect x="${n(64 - wide / 2)}" y="${n(foot - tall)}" width="${n(wide)}" height="${n(tall)}" rx="${n(5 * share)}" fill="${ink}" stroke="${white.edge}" stroke-width="2"/>${keys}`;
}

// Its glass is empty, so that the eye behind it is seen.
export const lens = (x: number, y: number, size: number) =>
  size < 2
    ? ""
    : `<g ${at(x, y)}><path d="M${n(size * 0.78)} ${n(size * 0.78)}L${n(size * 1.6)} ${n(size * 1.6)}" stroke="${ink}" stroke-width="${n(size * 0.46)}"/><circle r="${n(size)}" fill="#eaf4fd" stroke="${ink}" stroke-width="${n(size * 0.26)}"/></g>`;

export const cup = (x: number, y: number, size: number, steam: number) => {
  if (size < 0.1) return "";
  const wisp = (aside: number, late: number) => {
    const wave = 3 * Math.sin(steam * 7 + late);
    return `<path d="M${aside} -17q${n(4 + wave)} -5 0 -10t0 -10" fill="none" stroke="${white.edge}" stroke-width="3"/>`;
  };
  return `<g ${at(x, y)}><g transform="scale(${n(size)})">${wisp(-6, 0)}${wisp(6, 2)}<path d="M15 -9h3a5.5 5.5 0 0 1 0 11h-4" fill="none" stroke="#5f8f66" stroke-width="4"/><path d="M-17 -13H17V0A13 13 0 0 1 4 13H-4A13 13 0 0 1 -17 0Z" fill="#8fc08d" stroke="#5f8f66" stroke-width="2.4"/><path d="M-14 -10H14" stroke="#d9ead5" stroke-width="4"/></g></g>`;
};

const papers = ["#f3c652", "#ef8f86", "#8fc58c", "#85b6e6"] as const;

// Paper that bursts from the middle and sails down.
export const confetti = (share: number, x: number, y: number) =>
  share <= 0 || share >= 1
    ? ""
    : Array.from({ length: 12 }, (_, index) => {
        const way = (index / 11 - 0.5) * 2.5 + 0.12 * Math.sin(index * 5);
        const speed = 62 + 20 * Math.sin(index * 2.4);
        const flown = 1 - (1 - share) ** 2;
        const across = x + Math.sin(way) * speed * flown;
        const down = y - Math.cos(way) * speed * flown + 74 * share * share;
        const size = 4.4 * Math.min(1, (1 - share) * 4);
        return `<rect ${at(across, down, index * 47 + share * 500)} x="${n(-size)}" y="${n(-size * 0.6)}" width="${n(size * 2)}" height="${n(size * 1.2)}" rx="1.2" fill="${papers[index % papers.length]}" stroke="${papers[index % papers.length]}"/>`;
      }).join("");

// Short strokes that start at a distance from a place and point away from it.
export const rays = (
  x: number,
  y: number,
  near: number,
  far: number,
  turns: readonly number[],
  { colour = kinako.edge, wide = 5 } = {},
) =>
  far - near < 1
    ? ""
    : turns
        .map((turn) => {
          const [side, up] = [
            Math.sin((turn * Math.PI) / 180),
            Math.cos((turn * Math.PI) / 180),
          ];
          return `<path d="M${n(x + side * near)} ${n(y - up * near)}L${n(x + side * far)} ${n(y - up * far)}" stroke="${colour}" stroke-width="${n(wide)}"/>`;
        })
        .join("");

export const cloud = (x: number, y: number, size: number) =>
  size < 1
    ? ""
    : `<path ${at(x, y)} d="M${n(-size)} ${n(size * 0.5)}A${n(size * 0.5)} ${n(size * 0.5)} 0 0 1 ${n(-size * 0.6)} ${n(-size * 0.4)}A${n(size * 0.65)} ${n(size * 0.65)} 0 0 1 ${n(size * 0.6)} ${n(-size * 0.4)}A${n(size * 0.5)} ${n(size * 0.5)} 0 0 1 ${n(size)} ${n(size * 0.5)}Z" fill="${white.dough}" stroke="${white.edge}" stroke-width="2.4"/>`;

// Seen from behind, as one who reads holds it up to us.
export const book = (x: number, foot: number, share: number) =>
  share < 0.1
    ? ""
    : `<g ${at(x, foot)}><g transform="scale(${n(share)})"><path d="M0 -26Q-16 -34 -35 -29V-3Q-16 -8 0 0Q16 -8 35 -3V-29Q16 -34 0 -26Z" fill="#fffefa" stroke="#4f7fae" stroke-width="2.4"/><path d="M0 -23Q-16 -30 -35 -25V-2Q-16 -7 0 1Q16 -7 35 -2V-25Q16 -30 0 -23Z" fill="#85b6e6" stroke="#4f7fae" stroke-width="2.4"/><path d="M0 -23V0" stroke="#4f7fae" stroke-width="2.4"/></g></g>`;

// Drawn up over whoever lies there.
export const blanket = (share: number, foot: number, high: number) => {
  if (share < 0.05) return "";
  const [low, top] = [foot + 2.6, foot + 2.6 - high * share];
  const sheet = (down: number) =>
    `C3 ${n(top + 10 + down)} 26 ${n(top + down)} 64 ${n(top + down)}S125 ${n(top + 10 + down)} 123 ${n(low)}`;
  return `<path d="M5 ${n(low)}${sheet(0)}Z" fill="#fff3f0" stroke="#c4776e" stroke-width="2.4"/><path d="M5 ${n(low)}${sheet(9 * share)}Z" fill="#f4aaa2" stroke="#c4776e" stroke-width="2.4"/>`;
};

// Out of both eyes and into a pool.
export const tears = (now: number, share: number) => {
  if (share < 0.05) return "";
  const wave = Math.sin(now * 26);
  const stream = (colour: string, wide: number) =>
    [-1, 1]
      .map(
        (side) =>
          `<path d="M${64 + side * 15} 95Q${n(64 + side * (19 + wave))} 104 ${n(64 + side * (18 - wave))} ${n(95 + 25 * share)}" fill="none" stroke="${colour}" stroke-width="${n(wide * share)}"/>`,
      )
      .join("");
  const pool = `<ellipse cx="64" cy="121" rx="${n((52 + 2 * wave) * share)}" ry="${n(4.4 * share)}" fill="${water.fill}" stroke="${water.edge}" stroke-width="2"/>`;
  return pool + stream(water.edge, 11.5) + stream(water.fill, 7.5);
};

// The upper part of the sign of a question, as dough that grows from its lower end.
export const hook = (x: number, low: number, share: number, turn: number) => {
  if (share < 0.04) return "";
  const path = `M0 0C0 -14 20 -16 20 -32A20 19 0 0 0 -20 -32`;
  const stroke = (colour: string, wide: number, up = 0) =>
    `<path d="${path}" transform="translate(0 ${-up})" pathLength="1" stroke-dasharray="${n(share)} 2" fill="none" stroke="${colour}" stroke-width="${n(wide)}"/>`;
  const wide = 15 * Math.min(1, 0.4 + share);
  return `<g ${at(x, low, turn)}>${stroke(white.edge, wide + 4.6)}${stroke(white.shade, wide)}${stroke(white.dough, wide - 3, 1.2)}</g>`;
};

// What is said, without its words.
export const bubble = (x: number, y: number, size: number, now: number) => {
  if (size < 0.1) return "";
  const dots = [-10, 0, 10]
    .map(
      (aside, index) =>
        `<circle cx="${aside}" cy="${n(-2 * Math.max(0, Math.sin(now * 11 - index)))}" r="3.2" fill="${ink}"/>`,
    )
    .join("");
  return `<g ${at(x, y)}><g transform="scale(${n(size)})"><path d="M-14 -15H14A13 15 0 0 1 14 15H-4L-14 25L-14 15A13 15 0 0 1 -14 -15Z" fill="#fff" stroke="${mikan.edge}" stroke-width="2.6"/>${dots}</g></g>`;
};

// What the air leaves behind somebody who runs to the right.
export const rush = (now: number, share: number) =>
  share < 0.05
    ? ""
    : [58, 78, 98]
        .map((y, index) => {
          const flown = (now * 3.4 + index * 0.37) % 1;
          const from = 34 - 34 * flown;
          return `<path d="M${n(from)} ${y}h${n(-20 * share * Math.sin(Math.PI * flown))}" stroke="${mikan.edge}" stroke-width="5"/>`;
        })
        .join("");
