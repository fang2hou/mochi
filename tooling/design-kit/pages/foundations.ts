import type { Kit } from "../kit/components";
import { Paper } from "../kit/paper";
import { Sampler } from "./sampler";

const width = 1184;
const swatch = { width: 134, height: 56 };

const headings: Readonly<Record<string, string>> = {
  text: "Letters",
  on: "Letters on a ground of its own",
  border: "Lines",
  accent: "Accent",
  danger: "Danger",
  warning: "Warning",
  success: "Success",
  ai: "Written by AI",
  scrollbar: "Scrollbar",
  code: "Code",
  series: "Series of a chart",
  "on-gold": "On a gold ground",
};

const others = "Grounds and controls";

/** The tokens themselves: every sample is bound to the variable or the style it shows. */
export function writeFoundations(
  kit: Kit,
  collections: { readonly theme: string; readonly appearance: string },
  themes: readonly string[],
) {
  const { script, measures, type, shadows, palette } = kit;
  const paper = new Paper(kit);
  let left = 0;
  const sheet = (title: string, about: string, wide = width) => {
    const id = paper.stack(
      undefined,
      title,
      "vertical",
      {
        fill: "color/surface",
        radius: "radius/sheet",
        padding: "space/16",
        gap: "space/16",
      },
      { x: left, y: 0, width: wide + 64, sizingH: "fixed" },
    );
    left += wide + 64 + 96;
    const head = paper.stack(id, "head", "vertical", { gap: "space/3" });
    paper.text(head, title, "page/bold", "color/text/strong");
    paper.text(head, about, "body/regular", "color/text/2", { width: 720 });
    return id;
  };
  const section = (parent: number, title: string) => {
    const id = paper.stack(parent, title, "vertical", { gap: "space/8" });
    paper.text(id, title, "heading/bold", "color/text/strong");
    return id;
  };
  const rowOf = (parent: number) =>
    paper.stack(parent, "row", "horizontal", { gap: "space/8" });

  const colors = sheet(
    "Colours",
    "Each name is a variable of the collection Appearance, which has a light and a dark mode. Both take their value from the collection Theme, which has a mode for each theme. Set the two on any frame and everything in it follows.",
  );
  const families = new Map<string, string[]>();
  for (const name of palette.names()) {
    const [, family = "", own] = name.split("/");
    const heading =
      (own === undefined && family !== "text" && !(family in headings)
        ? undefined
        : headings[family]) ?? others;
    families.set(heading, [...(families.get(heading) ?? []), name]);
  }
  for (const heading of [others, ...Object.values(headings)]) {
    const names = families.get(heading);
    if (names === undefined) continue;
    const block = section(colors, heading);
    for (let from = 0; from < names.length; from += 8) {
      const row = rowOf(block);
      for (const name of names.slice(from, from + 8)) {
        const tile = paper.stack(row, name, "vertical", { gap: "space/2" });
        paper.frame(
          tile,
          "sample",
          { fill: name, line: "color/border", radius: "radius/button" },
          { ...swatch, layout: null },
        );
        paper.text(
          tile,
          name.replace("color/", ""),
          "tiny/regular",
          "color/text/2",
          {
            width: swatch.width,
          },
        );
      }
    }
  }

  const words = sheet(
    "Type",
    "Outfit, brought to the height of the other fonts of the library, so its sizes here are a little over the round ones of the code. A text takes its size and line from the collection Type, which has a mode for the mouse and one for the finger.",
  );
  for (const size of new Set(
    type.styles.map(({ name }) => name.split("/")[0] ?? ""),
  )) {
    const row = paper.stack(
      words,
      size,
      "horizontal",
      { gap: "space/16" },
      {
        crossAlign: "baseline",
      },
    );
    const own = type.styles.filter(({ name }) => name.startsWith(`${size}/`));
    paper.text(
      row,
      `${size}  ${own[0]?.css} / ${own[0]?.line}`,
      "label/regular",
      "color/text/3",
      {
        width: 132,
      },
    );
    for (const { name } of own)
      paper.text(row, "Monday, 12:40 PM", name, "color/text/strong", {
        width: 300,
      });
  }

  const sizes = sheet(
    "Spaces, corners and shadows",
    "What a part needs alone is in the collection Parts under its name; what belongs to all of them is here.",
  );
  const tokens = measures.tokens;
  const spaces = section(sizes, "Spaces");
  for (const { name, value } of tokens.filter((each) =>
    each.name.startsWith("space/"),
  )) {
    const row = paper.stack(
      spaces,
      name,
      "horizontal",
      { gap: "space/8" },
      {
        crossAlign: "center",
      },
    );
    paper.text(row, name, "label/regular", "color/text/2", { width: 96 });
    paper.text(row, String(value), "label/regular", "color/text/3", {
      width: 32,
    });
    const bar = paper.frame(
      row,
      "bar",
      { fill: "color/accent/fill" },
      {
        width: value,
        height: 16,
        layout: null,
      },
    );
    script.bind(bar, "width", measures.id(name));
  }
  const corners = section(sizes, "Corners");
  const radii = tokens.filter(
    ({ name }) => /^(surface-)?radius\//.test(name) && !/full|bar/.test(name),
  );
  for (let from = 0; from < radii.length; from += 8) {
    const row = rowOf(corners);
    for (const { name, value } of radii.slice(from, from + 8)) {
      const tile = paper.stack(row, name, "vertical", { gap: "space/2" });
      paper.frame(
        tile,
        "corner",
        { fill: "color/subtle", line: "color/border/strong", radius: name },
        { width: swatch.width, height: 88, layout: null },
      );
      paper.text(tile, `${name}  ${value}`, "tiny/regular", "color/text/2", {
        width: swatch.width,
      });
    }
  }
  const lights = section(sizes, "Shadows");
  const row = paper.stack(
    lights,
    "row",
    "horizontal",
    {},
    { gap: 48, padding: [8, 0, 40, 0] },
  );
  for (const [css, style] of shadows) {
    const card = paper.stack(
      row,
      css,
      "vertical",
      { fill: "color/popover", radius: "radius/card" },
      {
        width: 200,
        height: 112,
        sizingH: "fixed",
        sizingV: "fixed",
        mainAlign: "center",
        crossAlign: "center",
      },
    );
    script.dress(card, style);
    paper.text(card, css.replace("--shadow-", ""), "body/medium", "color/text");
  }

  const cell = 392;
  const gap = 32;
  const looks = sheet(
    "Themes",
    "One and the same frame, with nothing but the modes of its two collections set.",
    themes.length * cell + (themes.length - 1) * gap,
  );
  const sampler = new Sampler(kit, paper);
  for (const side of ["Light", "Dark"]) {
    const line = paper.stack(looks, side, "horizontal", {}, { gap });
    for (const theme of themes) {
      const frame = sampler.page(line, `${theme}, ${side.toLowerCase()}`);
      script.run("variable.setMode", {
        ids: [frame],
        collection: collections.theme,
        mode: theme,
      });
      script.run("variable.setMode", {
        ids: [frame],
        collection: collections.appearance,
        mode: side,
      });
    }
  }
  script.flush();
}
