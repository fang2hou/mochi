import { clamp } from "./springs";

export interface Dye {
  readonly dough: string;
  // The tone along the rim, widest at the foot.
  readonly shade: string;
  // The fine line that holds it on a white and on a dark chat.
  readonly edge: string;
}

export const ink = "#3e2c18";
export const blush = "#f3c46a";
export const rose = "#f08f88";
export const leaf = "#3f7849";
// The deep tones of the signs that are dough themselves.
export const azuki = "#c2504a";
export const indigo = "#2f6390";

export const white: Dye = {
  dough: "#fffefa",
  shade: "#dccfb0",
  edge: "#b9a783",
};
export const sakura: Dye = {
  dough: "#ffe6e1",
  shade: "#f8bfb6",
  edge: "#cc877d",
};
export const yomogi: Dye = {
  dough: "#e2f2dd",
  shade: "#afd5ab",
  edge: "#7ba57b",
};
export const sora: Dye = {
  dough: "#e3eefa",
  shade: "#b3d0eb",
  edge: "#7c9dbf",
};
export const kinako: Dye = {
  dough: "#ffe9ac",
  shade: "#f2c661",
  edge: "#c0943c",
};

const parts = (colour: string) =>
  [1, 3, 5].map((start) => Number.parseInt(colour.slice(start, start + 2), 16));
const mixed = (from: string, to: string, share: number) => {
  const end = parts(to);
  return `#${parts(from)
    .map((part, index) =>
      Math.round(part + ((end[index] ?? 0) - part) * clamp(share))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};

export const dyed = (from: Dye, to: Dye, share: number): Dye => ({
  dough: mixed(from.dough, to.dough, share),
  shade: mixed(from.shade, to.shade, share),
  edge: mixed(from.edge, to.edge, share),
});

export const water: Dye = {
  dough: "#a9d7f7",
  shade: "#a9d7f7",
  edge: "#4f8dbd",
};
