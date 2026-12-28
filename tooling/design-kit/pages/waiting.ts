import type { Kit } from "../kit/components";
import { Paper } from "../kit/paper";

/** The page of a group whose parts are still to come, so that nobody looks for them elsewhere. */
export function writeWaiting(
  kit: Kit,
  group: string,
  parts: readonly string[],
) {
  const paper = new Paper(kit);
  const sheet = paper.stack(
    undefined,
    group,
    "vertical",
    {
      fill: "color/surface",
      radius: "radius/sheet",
      padding: "space/16",
      gap: "space/3",
    },
    { x: 0, y: 0, minHeight: 176, mainAlign: "center" },
  );
  paper.text(sheet, group, "page/bold", "color/text/strong");
  paper.text(
    sheet,
    `Not in the kit yet: ${parts.join(", ")}.`,
    "body/regular",
    "color/text/2",
    { width: 720 },
  );
}
