import type { Variant } from "../description";
import { ComponentWriter, type Kit } from "./components";
import type { DrawnSet } from "./drawn";
import { Paper } from "./paper";

/** The room a set keeps around its variants, which the program gives it, and that of the ground under one alone. */
const setRoom = 20;
const deskRoom = 10;
const between = 24;
const labelLine = 18;
/** More than a letter of a label takes, for the room beside the rows. */
const letterWidth = 7;

const wordsOf = (variant: Variant, names: readonly string[]) =>
  names.map((name) => variant[name] ?? "");

const labelOf = (name: string, value: string) =>
  value === "true" ? name : value === "false" ? `not ${name}` : value;

/** Where each variant stands, with the names of the rows at the left and those of the columns above. */
function gridOf({ set, variants }: DrawnSet) {
  const names = Object.keys(set.variants);
  const rowNames = set.rows.length > 0 ? set.rows : names.slice(0, -1);
  const columnNames = names.filter((name) => !rowNames.includes(name));
  const order = (own: readonly string[]) => {
    const found = [
      ...new Map(
        variants.map(({ variant }) => [
          wordsOf(variant, own).join("\n"),
          variant,
        ]),
      ).entries(),
    ];
    const place = (variant: Variant) =>
      own.map((name) => set.variants[name]?.indexOf(variant[name] ?? "") ?? 0);
    return found.toSorted(([, a], [, b]) => {
      const [first, second] = [place(a), place(b)];
      const at = first.findIndex((each, index) => each !== second[index]);
      return at < 0 ? 0 : (first[at] ?? 0) - (second[at] ?? 0);
    });
  };
  const rows = order(rowNames);
  const columns = order(columnNames);
  const cells = variants.map(({ variant, layer, isOnDesk }) => ({
    isOnDesk,
    row: rows.findIndex(
      ([key]) => key === wordsOf(variant, rowNames).join("\n"),
    ),
    column: columns.findIndex(
      ([key]) => key === wordsOf(variant, columnNames).join("\n"),
    ),
    width: layer.seen.box[2],
    height: layer.seen.box[3],
  }));
  const most = (
    count: number,
    of: "row" | "column",
    side: "width" | "height",
  ) =>
    Array.from({ length: count }, (_, index) =>
      Math.ceil(
        Math.max(
          ...cells
            .filter((cell) => cell[of] === index)
            .map((cell) => cell[side]),
        ) - 0.1,
      ),
    );
  const widths = most(columns.length, "column", "width").map((each) =>
    Math.max(each, 64),
  );
  const heights = most(rows.length, "row", "height");
  const sum = (
    sizes: readonly number[],
    count: number,
    gap: (index: number) => number,
  ) =>
    sizes
      .slice(0, count)
      .reduce((all, size, index) => all + size + gap(index), 0);
  // The rows of one group, such as one size, stand together.
  const isLast = (index: number) =>
    rowNames.length > 1 &&
    rows[index + 1] !== undefined &&
    rows[index]?.[1][rowNames[0] ?? ""] !==
      rows[index + 1]?.[1][rowNames[0] ?? ""];
  const left = columns.map((_, index) => sum(widths, index, () => between));
  const top = rows.map((_, index) =>
    sum(heights, index, (each) => (isLast(each) ? between * 3 : between)),
  );
  return {
    cells: cells.map(
      ({ row, column }) => [left[column] ?? 0, top[row] ?? 0] as const,
    ),
    desks: cells.flatMap(({ row, column, width, height, isOnDesk }) =>
      isOnDesk
        ? [{ x: left[column] ?? 0, y: top[row] ?? 0, width, height }]
        : [],
    ),
    rows: rows.map(([, variant], index) => ({
      names: rowNames.map((name) => labelOf(name, variant[name] ?? "")),
      top: top[index] ?? 0,
      height: heights[index] ?? 0,
      begins: index === 0 || isLast(index - 1),
    })),
    columns: columns.map(([, variant], index) => ({
      name: columnNames
        .map((name) => labelOf(name, variant[name] ?? ""))
        .join(", "),
      left: left[index] ?? 0,
      width: widths[index] ?? 0,
    })),
    width: (left.at(-1) ?? 0) + (widths.at(-1) ?? 0),
    height: (top.at(-1) ?? 0) + (heights.at(-1) ?? 0),
  };
}

export interface SheetNote {
  readonly title: string;
  readonly about: string;
  readonly address: string;
}

/** One sheet for each part: its purpose, and under it its sets with all their variants. Its place is given later. */
export function writeSheet(
  kit: Kit,
  sets: readonly DrawnSet[],
  { title, about, address }: SheetNote,
): number {
  const paper = new Paper(kit);
  const writer = new ComponentWriter(kit);
  const sheet = paper.stack(
    undefined,
    title,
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
  paper.text(head, title, "page/bold", "color/text/strong");
  paper.text(head, about, "body/regular", "color/text/2", { width: 720 });
  paper.text(head, address, "note/regular", "color/text/3");
  for (const drawn of sets) {
    const { set } = drawn;
    const grid = gridOf(drawn);
    const hasRows = grid.rows.some(({ names }) => names.some(Boolean));
    const wide = (place: (names: readonly string[]) => string) =>
      Math.max(...grid.rows.map(({ names }) => place(names).length)) *
        letterWidth +
      16;
    const first = wide(([group = ""]) => group);
    const labels = hasRows
      ? Math.ceil(first + wide(([, ...own]) => own.join(", ")))
      : 0;
    const above = grid.columns.some(({ name }) => name !== "")
      ? labelLine + 14
      : 0;
    const isAlone = Object.keys(set.variants).length === 0;
    const room = !isAlone ? setRoom : grid.desks.length > 0 ? deskRoom : 0;
    const block = paper.stack(sheet, `${set.component} variants`, "vertical", {
      gap: "space/6",
    });
    paper.text(block, set.component, "title/bold", "color/text/strong");
    const field = paper.frame(
      block,
      "variants",
      {},
      {
        width: labels + grid.width + 2 * room,
        height: above + grid.height + 2 * room,
        layout: null,
      },
    );
    for (const { name, left } of grid.columns)
      if (name !== "")
        paper.text(field, name, "label/bold", "color/text/3", {
          x: labels + room + left,
          y: 0,
        });
    for (const { names, top, height: high, begins } of grid.rows) {
      const middle = above + room + top + (high - labelLine) / 2;
      const [group = "", ...own] = names;
      if (own.length === 0)
        paper.text(field, group, "label/bold", "color/text/3", {
          x: 0,
          y: middle,
        });
      else {
        if (begins)
          paper.text(field, group, "label/bold", "color/text/strong", {
            x: 0,
            y: middle,
          });
        paper.text(field, own.join(", "), "label/regular", "color/text/3", {
          x: first,
          y: middle,
        });
      }
    }
    for (const { x, y: down, width, height: high } of grid.desks)
      paper.frame(
        field,
        "desk",
        { fill: "color/desk", radius: "radius/control" },
        {
          x: labels + room + x - deskRoom,
          y: above + room + down - deskRoom,
          width: width + 2 * deskRoom,
          height: high + 2 * deskRoom,
          layout: null,
        },
      );
    const { id } = writer.writeSet(
      drawn,
      field,
      (index) => {
        const [left = 0, top = 0] = grid.cells[index] ?? [];
        return [labels + room + left, above + room + top];
      },
      set.about ?? `${about} ${address}`,
    );
    // What an instance shows makes a variant higher after its set was measured.
    if (!isAlone)
      kit.script.runLast("node.set", {
        ids: [id],
        width: grid.width + 2 * room,
        height: grid.height + 2 * room,
      });
  }
  return sheet;
}
