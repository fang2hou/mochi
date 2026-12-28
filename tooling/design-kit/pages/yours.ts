import type { Collections, Kit } from "../kit/components";
import { Paper } from "../kit/paper";
import { colorInputs } from "../kit/style";
import { exampleStyles } from "../own";
import { Sampler } from "./sampler";

const fill = { sizingH: "fill" };
const own = { theme: "Your own", corners: "Your own", shadows: "Your own" };

type Modes = Partial<Record<keyof Collections, string>>;

/** Five steps to a style of one's own, each beside a live example, and three styles made that way. */
export function writeYours(kit: Kit) {
  const { script, shadows } = kit;
  const paper = new Paper(kit);
  const sampler = new Sampler(kit, paper);
  const sheet = paper.stack(
    undefined,
    "Make it yours",
    "vertical",
    {
      fill: "color/surface",
      radius: "radius/sheet",
      padding: "space/16",
      gap: "space/16",
    },
    { x: 0, y: 0 },
  );
  const head = paper.stack(sheet, "head", "vertical", { gap: "space/3" });
  paper.text(head, "Make it yours", "page/bold", "color/text/strong");
  paper.text(
    head,
    "You change values in the collection Style and choose modes for a frame or a page. The parts take everything from there, so none of them has to be touched.",
    "body/regular",
    "color/text/2",
    { width: 720 },
  );

  const step = (number: string, title: string, about: string) => {
    const row = paper.stack(
      sheet,
      `Step ${number}`,
      "horizontal",
      { gap: "space/16" },
      { crossAlign: "center" },
    );
    const words = paper.stack(
      row,
      "words",
      "vertical",
      { gap: "space/3" },
      { width: 320, sizingH: "fixed" },
    );
    paper.text(words, `${number}  ${title}`, "title/bold", "color/text/strong");
    paper.text(words, about, "body/regular", "color/text/2", {
      ...fill,
      textAutoResize: "height",
    });
    return paper.stack(
      row,
      "example",
      "horizontal",
      { gap: "space/8" },
      { crossAlign: "center" },
    );
  };
  const tile = (parent: number, name: string, modes: Modes, width = 280) => {
    const id = paper.stack(
      parent,
      name,
      "vertical",
      {
        fill: "color/desk",
        radius: "radius/card",
        padding: "space/10",
        gap: "space/6",
      },
      { width, sizingH: "fixed" },
    );
    paper.text(id, name, "label/bold", "color/text/2");
    paper.dress(id, modes);
    return id;
  };
  const buttons = (parent: number) => {
    const row = paper.stack(parent, "buttons", "horizontal", {
      gap: "group/gap",
    });
    sampler.part(row, "Button", { tone: "primary" }, { children: "Save" });
    sampler.part(row, "Button", { tone: "ghost" }, { children: "Cancel" });
  };
  const field = (parent: number) =>
    sampler.part(
      parent,
      "SelectTrigger",
      { filled: "true" },
      { value: "Finance" },
      fill,
    );
  const row = (parent: number, title: string, isSelected = false) =>
    sampler.part(
      parent,
      "ListItem",
      { selected: String(isSelected) },
      { title, "show description": false, cell: "$318.50", "show cell": true },
      fill,
    );

  const first = step(
    "1",
    "Take your own theme",
    "Select a page or a frame. Under its variable modes set Theme, Corners and Shadows to Your own. It now listens to Style.",
  );
  for (const [name, modes] of [
    ["Ink and gold", {}],
    ["Your own", own],
  ] as const) {
    const id = tile(first, name, modes);
    row(id, "Alder Office Supply", true);
    field(id);
    buttons(id);
  }

  const second = step(
    "2",
    "Choose six colours",
    "In Style, for light and for dark: main, highlight, ground, surface, line and text. The other colours of the theme are mixed from them. Warnings, errors, charts and code keep theirs.",
  );
  for (const side of ["Light", "Dark"]) {
    const id = tile(second, side, { ...own, appearance: side }, 420);
    const swatches = paper.stack(id, "colours", "horizontal", {
      gap: "space/4",
    });
    for (const [name, [token]] of Object.entries(colorInputs)) {
      const swatch = paper.stack(swatches, name, "vertical", {
        gap: "space/2",
      });
      paper.frame(
        swatch,
        "sample",
        { fill: token, line: "color/border/strong", radius: "radius/button" },
        { width: 56, height: 44, layout: null },
      );
      paper.text(swatch, name, "tiny/regular", "color/text/2");
    }
    buttons(id);
  }

  const third = step(
    "3",
    "Say how round it is",
    "Corners has the modes Mochi, Soft and Square. For other numbers choose Your own and change the eight corners in Style. Rings and low fields follow.",
  );
  for (const corners of ["Square", "Soft", "Mochi"]) {
    const id = tile(third, corners, { corners }, 240);
    field(id);
    buttons(id);
  }

  const fourth = step(
    "4",
    "Say how dense it is",
    "Density has the modes Compact, Regular and Roomy for heights and room. Shadows go from Regular over Soft to None. Each number can be changed in its collection.",
  );
  for (const [density, depth] of [
    ["Compact", "None"],
    ["Regular", "Soft"],
    ["Roomy", "Regular"],
  ] as const) {
    const id = tile(fourth, density, { density, shadows: depth }, 240);
    field(id);
    const menu = paper.stack(
      id,
      `Shadows: ${depth}`,
      "vertical",
      { fill: "color/popover", radius: "radius/control", padding: "space/6" },
      fill,
    );
    const cast = shadows.get("--shadow-popover");
    if (cast !== undefined) script.dress(menu, cast);
    paper.text(menu, `Shadows: ${depth}`, "body/regular", "color/text");
    buttons(id);
  }

  const fifth = step(
    "5",
    "Choose fonts and lines",
    "In Style: one font to read, one for large figures, and the two widths of a line. These hold in every theme. The sizes are fitted to Outfit, another font may look larger.",
  );
  for (const [name, style] of [
    ["Outfit", "Your own"],
    ["Inter", "Square and cool"],
  ] as const) {
    const id = tile(fifth, name, { style });
    paper.text(id, "$1,558.50", "figure/bold", "color/text/strong");
    paper.text(id, "Due this week, two bills", "body/regular", "color/text");
    field(id);
  }

  const last = paper.stack(sheet, "Three styles", "vertical", {
    gap: "space/8",
  });
  const words = paper.stack(last, "words", "vertical", { gap: "space/2" });
  paper.text(
    words,
    "Three styles made only this way",
    "title/bold",
    "color/text/strong",
  );
  paper.text(
    words,
    "Each is a mode of Style with its own values. The frames hold the same parts.",
    "body/regular",
    "color/text/2",
  );
  for (const appearance of ["Light", "Dark"]) {
    const line = paper.stack(last, appearance, "horizontal", {
      gap: "space/16",
    });
    for (const { title } of exampleStyles) {
      const id = sampler.page(line, title);
      paper.dress(id, {
        ...own,
        style: title,
        appearance,
        density:
          title === "Dense and sober"
            ? "Compact"
            : title === "Round and pastel"
              ? "Roomy"
              : "Regular",
      });
    }
  }
  paper.text(
    sheet,
    "Exact colours from three decisions, as the site works them out: mise run design-kit --own '#1f6f78' '#f6c98a' 0.3",
    "note/regular",
    "color/text/2",
  );
  script.flush();
}
