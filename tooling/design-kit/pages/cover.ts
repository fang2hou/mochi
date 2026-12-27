import { brand, mark, markSize, wordmark } from "../../brand";
import type { Kit } from "../kit/components";
import { Paper } from "../kit/paper";
import { scaledPath } from "../kit/paths";
import { Sampler } from "./sampler";

const size = { width: 1600, height: 900 };
const names = { height: 72, x: 112, y: 400 };
const mochi = 168;

function draw(
  { script, palette }: Kit,
  parent: number,
  name: string,
  path: string,
  scale: number,
  color: string,
  [x, y]: readonly [number, number],
) {
  const id = script.create(
    {
      parent,
      name,
      path: scaledPath(path, scale),
      x,
      y,
      props: { fill: "#000000", stroke: "none" },
    },
    "vector.create",
  );
  script.bind(id, "fill", palette.id(color));
}

/** The name, one sentence, and a few of the parts themselves. */
export function writeCover(kit: Kit) {
  const paper = new Paper(kit);
  const sampler = new Sampler(kit, paper);
  const cover = paper.frame(
    undefined,
    "Cover",
    { fill: "color/desk" },
    { x: 0, y: 0, ...size, layout: null, clip: true },
  );
  const scale = mochi / markSize;
  for (const [index, { path }] of mark.entries())
    draw(
      kit,
      cover,
      index === 0 ? "mochi" : "kinako",
      path,
      scale,
      index === 0 ? "color/hit" : "color/hit-current",
      [names.x - 4, names.y - mochi - 32],
    );
  draw(
    kit,
    cover,
    brand.name,
    wordmark.path,
    names.height / wordmark.height,
    "color/text/strong",
    [names.x, names.y],
  );
  const words = paper.stack(
    cover,
    "words",
    "vertical",
    { gap: "space/8" },
    {
      x: names.x,
      y: names.y + names.height + 40,
    },
  );
  paper.text(words, "Design kit", "page/bold", "color/text/strong");
  paper.text(
    words,
    "The parts of the library as components, drawn with its own colours, sizes and type, in five themes, light and dark.",
    "title/regular",
    "color/text/2",
    { width: 440 },
  );
  paper.text(words, brand.site, "body/medium", "color/text/2");

  const shown = paper.stack(
    cover,
    "parts",
    "horizontal",
    { gap: "space/16" },
    {
      x: 660,
      y: 0,
      height: size.height,
      sizingV: "fixed",
      crossAlign: "center",
    },
  );
  const first = paper.stack(shown, "column", "vertical", { gap: "space/12" });
  const fill = { sizingH: "fill" };
  sampler.part(first, "Dialog", { size: "small" });
  sampler.part(
    first,
    "Composer",
    { filled: "true" },
    { value: "Which bills are due this week?" },
    fill,
  );
  const last = paper.stack(
    first,
    "row",
    "horizontal",
    { gap: "space/12" },
    fill,
  );
  sampler.part(last, "SelectContent");
  const small = paper.stack(last, "column", "vertical", { gap: "space/8" });
  sampler.part(
    small,
    "Button",
    { tone: "secondary" },
    { children: "New note", leading: true },
  );
  sampler.part(
    small,
    "Badge",
    { tone: "success", size: "row" },
    { children: "Paid" },
  );
  sampler.part(
    small,
    "Badge",
    { tone: "warning", size: "row" },
    { children: "Due soon" },
  );
  sampler.bills(shown);
  kit.script.flush();
}
