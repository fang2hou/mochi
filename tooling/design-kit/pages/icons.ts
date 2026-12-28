import type { Kit } from "../kit/components";
import { iconSize } from "../kit/icon-set";
import { Paper } from "../kit/paper";
import type { SeenIcon } from "../seen";

const columns = 10;
const cell = { width: 128, height: 72 };

/** All icons on one sheet, each with its name under it. */
export function writeIcons(kit: Kit, icons: readonly SeenIcon[]) {
  const paper = new Paper(kit);
  const sheet = paper.stack(
    undefined,
    "Icons",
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
  paper.text(head, "Icons", "page/bold", "color/text/strong");
  paper.text(
    head,
    "Every icon the parts bring, from Lucide and those of the library. A part shows its icon through a property that exchanges it. Drawn at 16 px with a line of 1.5 px, which stays 1.5 px at 12 and 14 px and is 1.75 px at 20 px.",
    "body/regular",
    "color/text/2",
    { width: 720 },
  );
  const field = paper.frame(
    sheet,
    "all icons",
    {},
    {
      width: columns * cell.width,
      height: Math.ceil(icons.length / columns) * cell.height,
      layout: null,
    },
  );
  for (const [index, icon] of icons.entries()) {
    const x = (index % columns) * cell.width;
    const y = Math.floor(index / columns) * cell.height;
    kit.icons.write(icon, field, x + (cell.width - iconSize) / 2, y + 12);
    paper.text(field, icon.name, "tiny/regular", "color/text/3", {
      x,
      y: y + 40,
      width: cell.width,
      textAlign: "center",
    });
  }
  kit.script.flush();
}
