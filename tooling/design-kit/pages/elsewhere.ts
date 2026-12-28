import type { Kit } from "../kit/components";
import { Paper } from "../kit/paper";

interface Page {
  readonly name: string;
  readonly title: string;
}

/** The pages of the site without a component here, each with its reason. */
const reasons: readonly {
  readonly why: string;
  readonly pages: readonly (readonly [name: string, instead?: string])[];
}[] = [
  {
    why: "Only a movement or a behaviour. See it on the site",
    pages: [
      ["caret"],
      ["content-transition"],
      ["list-highlight"],
      ["presence"],
      ["scroll-area"],
      ["selection-indicator"],
      ["shimmer-text"],
      ["stable-width-text"],
      ["text-morph"],
      ["use-scale-correction"],
    ],
  },
  {
    why: "Code without a look",
    pages: [["lazy-module"], ["portal-host"], ["ui-text"]],
  },
  {
    why: "Looks like a part that is here",
    pages: [
      ["anchored-popover", "Popover"],
      ["context-menu", "Menu"],
      ["error-boundary", "ErrorBanner"],
      ["simple-select", "Select"],
      ["skeleton-shape", "Skeleton"],
    ],
  },
  { why: "On the page Icons", pages: [["agent-icons"], ["icon"]] },
];

/** Names what somebody would look for in vain. It stands below the cover. */
export function writeElsewhere(
  kit: Kit,
  missing: readonly Page[],
  width: number,
  y: number,
) {
  const named = new Set(
    reasons.flatMap(({ pages }) => pages.map(([name]) => name)),
  );
  const stray = [
    ...missing.filter(({ name }) => !named.has(name)).map(({ name }) => name),
    ...[...named].filter((name) => missing.every((each) => each.name !== name)),
  ];
  if (stray.length > 0)
    throw new Error(
      `${stray.join(", ")}: either describe it in \`parts/\` or say in \`pages/elsewhere.ts\` why it is not here`,
    );
  const titles = new Map(missing.map(({ name, title }) => [name, title]));
  const paper = new Paper(kit);
  const sheet = paper.stack(
    undefined,
    "Not in the kit",
    "vertical",
    {
      fill: "color/surface",
      radius: "radius/sheet",
      padding: "space/16",
      gap: "space/16",
    },
    { x: 0, y, width, sizingH: "fixed" },
  );
  const head = paper.stack(sheet, "head", "vertical", { gap: "space/3" });
  paper.text(head, "Not in the kit", "page/bold", "color/text/strong");
  paper.text(
    head,
    "These pages of the site have no component here.",
    "body/regular",
    "color/text/2",
  );
  const columns = paper.stack(sheet, "reasons", "horizontal", {}, { gap: 48 });
  for (const { why, pages } of reasons) {
    const column = paper.stack(columns, why, "vertical", { gap: "space/6" });
    paper.text(column, why, "body/bold", "color/text/strong", { width: 340 });
    const names = paper.stack(column, "pages", "vertical", { gap: "space/2" });
    for (const [name, instead] of pages)
      paper.text(
        names,
        `${titles.get(name)}${instead === undefined ? "" : `: ${instead}`}`,
        "body/regular",
        "color/text/2",
      );
  }
}
