export const meanings = [
  "kansha",
  "taiouchuu",
  "mimashita",
  "ryoukai",
  "sugoi",
] as const;

export type Meaning = (typeof meanings)[number];

// One idea of a drawing, carried by every meaning: the insides of an SVG of 128 by 128.
export type Direction = Readonly<Record<Meaning, string>>;
