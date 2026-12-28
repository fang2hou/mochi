import {
  bead,
  dough,
  type Flavour,
  flavours,
  painted,
  placed,
  shape,
  shine,
  string,
} from "./parts";

// What a dumpling needs to act: limbs of dough, and a face that means it.

export const limb = (d: string, flavour: Flavour, width = 19) =>
  dough(string(d, width), flavour, 4);

const both = (x: number, apart: number, art: (side: -1 | 1) => string) =>
  placed({ x: x - apart }, art(-1)) + placed({ x: x + apart }, art(1));

interface Eyes {
  readonly x: number;
  readonly y: number;
  readonly apart: number;
  readonly size?: number;
}

const eyes =
  (eye: string) =>
  ({ x, y, apart, size = 1 }: Eyes, flavour: Flavour): string =>
    painted(
      flavour.ink,
      placed(
        { y },
        both(x, apart, () => placed({ wide: size }, eye)),
      ),
    );

export const round = eyes(
  '<ellipse rx="7.5" ry="9.5"/>' + painted(shine, bead(-2.5, -3.5, 2.8)),
);

export const shut = eyes(string("M-9 -3Q0 8 9 -3", 6));
export const starry = eyes(
  '<path d="M0 -13L4 -4.5L13 -4L6 2.5L8.5 12L0 6.5L-8.5 12L-6 2.5L-13 -4L-4 -4.5Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
);

// Inner ends down for resolve, up for what touches one.
export const brows = (
  { x, y, apart, size = 1 }: Eyes,
  lean: number,
  flavour: Flavour,
) =>
  painted(
    flavour.ink,
    both(x, apart, (side) =>
      placed(
        { y, wide: size },
        string(`M-8 ${side * lean}L8 ${-side * lean}`, 5),
      ),
    ),
  );

export const blush = ({ x, y, apart, size = 1 }: Eyes, strong = 0.75) =>
  `<g fill="${flavours.red.dough}" opacity="${strong}">${both(x, apart, () => `<ellipse cy="${y}" rx="${8 * size}" ry="${5 * size}"/>`)}</g>`;

// A mouth wide open, with its tongue. It hangs from its upper edge.
export const laughing = (
  x: number,
  y: number,
  wide: number,
  tall: number,
  flavour: Flavour,
) =>
  placed(
    { x, y },
    painted(
      flavour.ink,
      `<path d="M${-wide / 2} 0Q0 ${tall * 0.16} ${wide / 2} 0Q${wide / 2} ${tall} 0 ${tall}Q${-wide / 2} ${tall} ${-wide / 2} 0Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>`,
    ) +
      painted(
        flavours.red.dough,
        `<ellipse cy="${tall * 0.8}" rx="${wide * 0.24}" ry="${tall * 0.18}"/>`,
      ),
  );

export const awed = (
  x: number,
  y: number,
  wide: number,
  tall: number,
  flavour: Flavour,
) =>
  painted(
    flavour.ink,
    `<ellipse cx="${x}" cy="${y}" rx="${wide / 2}" ry="${tall / 2}"/>`,
  ) +
  painted(
    flavours.red.dough,
    `<ellipse cx="${x}" cy="${y + tall * 0.28}" rx="${wide * 0.3}" ry="${tall * 0.17}"/>`,
  );

export const smile = (x: number, y: number, wide: number, flavour: Flavour) =>
  painted(
    flavour.ink,
    string(
      `M${x - wide / 2} ${y}Q${x} ${y + wide * 0.45} ${x + wide / 2} ${y}`,
      5,
    ),
  );

export const drop = (x: number, y: number, size: number, turn = 0) =>
  dough(
    placed(
      { x, y, turn, wide: size },
      shape("M0 -13Q8 0 8 5A8 8 0 0 1 -8 5Q-8 0 0 -13Z"),
    ),
    flavours.blue,
    3,
  );

const heartForm =
  "M0 32C-11 21 -34 6 -34 -13C-34 -31 -10 -36 0 -19C10 -36 34 -31 34 -13C34 6 11 21 0 32Z";
export const heart = (x: number, y: number, size: number, turn = 0) =>
  dough(
    placed({ x, y, turn, wide: size }, shape(heartForm)),
    flavours.red,
    3 + size * 2,
  );
