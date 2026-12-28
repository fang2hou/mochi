import {
  type Decisions,
  sheetOf,
  type Theme,
  themeOf,
  tokensOf,
} from "../../skill/scripts/theme-colours";

/** The corners in the order of `cornerNames`, as they are drawn. */
type Corners = readonly number[];

export const cornerNames = [
  "tag",
  "compact",
  "button",
  "inside",
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
] as const;

export interface Style {
  readonly title: string;
  readonly className: string;
  readonly decisions: Decisions;
  readonly corners: Corners;
  readonly line: number;
  readonly strongLine: number;
  readonly reading: string;
  readonly figures: string;
  readonly code: string;
  /** How far below a part its shadow lies, and how soft it is. */
  readonly shadow: { readonly drop: number; readonly blur: number };
}

export const ownStyle: Style = {
  title: "Your own",
  className: "own",
  decisions: { main: "#1f6f78", highlight: "#f6c98a", warmth: 0.3 },
  corners: [6, 8, 10, 12, 14, 16, 16, 16, 16],
  line: 1,
  strongLine: 1.5,
  reading: "Outfit",
  figures: "Outfit",
  code: "Menlo",
  shadow: { drop: 12, blur: 32 },
};

/** Shown on the page "Make it yours", and what the rules of one's own theme are fitted to. */
export const exampleStyles: readonly Style[] = [
  {
    title: "Square and cool",
    className: "square",
    decisions: { main: "#0f4c75", highlight: "#9fdfe6", warmth: -1 },
    corners: [1, 2, 2, 2, 2, 3, 4, 4, 4],
    line: 1,
    strongLine: 2,
    reading: "Inter",
    figures: "Inter",
    code: "Menlo",
    shadow: { drop: 4, blur: 8 },
  },
  {
    title: "Round and pastel",
    className: "round",
    decisions: { main: "#8a4fc4", highlight: "#ffc9de", warmth: 0.4 },
    corners: [10, 14, 18, 20, 20, 30, 40, 44, 52],
    line: 1,
    strongLine: 2,
    reading: "Outfit",
    figures: "Outfit",
    code: "Menlo",
    shadow: { drop: 20, blur: 56 },
  },
  {
    title: "Dense and sober",
    className: "sober",
    decisions: { main: "#33483f", highlight: "#d8d2bd", warmth: 0.5 },
    corners: [3, 4, 5, 6, 6, 10, 12, 14, 16],
    line: 1,
    strongLine: 1.5,
    reading: "Inter",
    figures: "Inter",
    code: "Menlo",
    shadow: { drop: 0, blur: 0 },
  },
];

const template = async () =>
  tokensOf(await Bun.file("registry/ui/tokens.css").text());

export async function sheetsOf(styles: readonly Style[]): Promise<string> {
  const tokens = await template();
  return styles
    .map(({ className, decisions, title }) => {
      const theme: Theme = themeOf(tokens, decisions);
      return sheetOf(className, theme, title, false);
    })
    .join("\n");
}

/** `--own <main> <highlight> <ground>`: two colours in hex, and the ground from -1, cool, to 1, warm. */
export function decisionsOf(given: readonly string[]): Decisions {
  const [main = "", highlight = "", ground = ""] = given;
  const isHex = (value: string) => /^#[\da-f]{6}$/i.test(value);
  const warmth = Number(ground);
  if (
    !isHex(main) ||
    !isHex(highlight) ||
    ground === "" ||
    !(Math.abs(warmth) <= 1)
  )
    throw new Error(
      "Say the main colour, the highlight and the ground, such as `--own '#1f6f78' '#f6c98a' 0.3`. The ground goes from -1, cool, to 1, warm.",
    );
  return { main, highlight, warmth };
}
