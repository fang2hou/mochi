import { type Kit, keyOf } from "../kit/components";
import type { Paper } from "../kit/paper";
import type { Variant } from "../description";

type Properties = Readonly<Record<string, string | boolean>>;

/** Puts parts of the kit on a page; one that is not in the file is left out. */
export class Sampler {
  readonly #kit: Kit;
  readonly #paper: Paper;

  constructor(kit: Kit, paper: Paper) {
    this.#kit = kit;
    this.#paper = paper;
  }

  part(
    parent: number,
    component: string,
    variant: Variant = {},
    properties: Properties = {},
    props: Readonly<Record<string, unknown>> = {},
  ): number | undefined {
    const { script, sets } = this.#kit;
    const set = sets.get(component);
    if (set === undefined) return undefined;
    const [first = ""] = set.variants.keys();
    const asked = Object.fromEntries(
      first
        .split(", ")
        .filter(Boolean)
        .map((each) => each.split("=") as [string, string])
        .map(([name, value]) => [name, variant[name] ?? value]),
    );
    const main = set.variants.get(keyOf(asked));
    if (main === undefined)
      throw new Error(`${component} has no variant ${keyOf(asked)}`);
    const id = script.instance(main.id, { parent });
    if (Object.keys(props).length > 0)
      script.run("node.set", { ids: [id], ...props });
    if (Object.keys(properties).length > 0)
      script.runLast("instance.setProperties", { ids: [id], properties });
    return id;
  }

  /** A card on the ground of a page, which says at a glance whether a theme reaches everything. */
  page(parent: number, name: string): number {
    const paper = this.#paper;
    const ground = paper.stack(parent, name, "vertical", {
      fill: "color/desk",
      radius: "radius/sheet",
      padding: "space/12",
      gap: "space/6",
    });
    paper.text(ground, name, "label/bold", "color/text/2");
    this.bills(ground);
    return ground;
  }

  bills(parent: number): number {
    const paper = this.#paper;
    const fill = { sizingH: "fill" };
    const card = paper.stack(
      parent,
      "card",
      "vertical",
      {
        fill: "color/surface",
        line: "color/border/panel",
        radius: "radius/card",
        padding: "space/10",
        gap: "space/8",
      },
      { width: 344, sizingH: "fixed" },
    );
    const head = paper.stack(
      card,
      "head",
      "horizontal",
      { gap: "space/4" },
      {
        ...fill,
        crossAlign: "center",
        mainAlign: "spaceBetween",
      },
    );
    paper.text(head, "Bills", "title/bold", "color/text/strong");
    this.part(
      head,
      "Badge",
      { tone: "warning" },
      { children: "2 due this week" },
    );
    this.part(card, "SegmentedControl", {}, {}, fill);
    const list = paper.stack(
      card,
      "rows",
      "vertical",
      { gap: "menu/gap" },
      fill,
    );
    const rows = [
      ["Northwind Trading", "Due Mar 12", "$1,240.00"],
      ["Alder Office Supply", "Due Mar 14", "$318.50"],
      ["Harbor Logistics", "Due Mar 20", "$2,075.00"],
    ] as const;
    for (const [index, [title, description, cell]] of rows.entries())
      this.part(
        list,
        "ListItem",
        { selected: String(index === 1) },
        {
          title,
          description,
          cell,
          "show description": true,
          "show cell": true,
        },
        fill,
      );
    this.part(
      card,
      "SelectTrigger",
      { filled: "true" },
      { value: "Finance" },
      fill,
    );
    const settings = paper.stack(
      card,
      "setting",
      "horizontal",
      { gap: "space/4" },
      {
        ...fill,
        crossAlign: "center",
      },
    );
    this.part(settings, "Checkbox", { checked: "true" });
    paper.text(settings, "Send receipts", "body/regular", "color/text", fill);
    this.part(settings, "Switch", { checked: "true" });
    const foot = paper.stack(
      card,
      "foot",
      "horizontal",
      { gap: "group/gap" },
      {
        ...fill,
        mainAlign: "max",
      },
    );
    this.part(foot, "Button", { tone: "ghost" }, { children: "Later" });
    this.part(foot, "Button", { tone: "primary" }, { children: "Pay 2 bills" });
    return card;
  }
}
