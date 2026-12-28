import type { Kit } from "../kit/components";
import { Paper } from "../kit/paper";
import { Pieces } from "../kit/pieces";
import { Sampler } from "./sampler";

const fill = { sizingH: "fill" };
const screens = {
  phone: [390, 720],
  tablet: [820, 1080],
  desk: [1280, 800],
  free: [560, 400],
} as const;

export const states = {
  draft: "neutral",
  "for review": "warning",
  agreed: "info",
  built: "success",
} as const;

const markTones = {
  note: ["color/ink", "color/on/ink"],
  question: ["color/warning", "color/on/solid"],
  decision: ["color/success", "color/on/solid"],
} as const;

const noteKinds = {
  note: {
    mark: "note",
    title: undefined,
    text: "The amount stands at the end of the row, in the middle of its height.",
  },
  explanation: {
    mark: "note",
    title: "Why the week comes first",
    text: "Most bills are paid once a week. The list opens on it, and day and month are one press away.",
  },
  question: {
    mark: "question",
    title: "What if two people pay at once?",
    text: "The second one could see who was faster, or both could wait for each other.",
  },
  decision: {
    mark: "decision",
    title: "One button pays all that is due",
    text: "Agreed on March 12. A single bill is paid from its own page.",
  },
} as const;

const arrowPaths = {
  straight: { right: "M0 12H160", down: "M12 0V160" },
  bent: {
    right: "M0 8H72Q80 8 80 16V80Q80 88 88 88H160",
    down: "M8 0V72Q8 80 16 80H80Q88 80 88 88V160",
  },
  curved: {
    right: "M0 8C88 8 72 88 160 88",
    down: "M8 0C8 88 88 72 88 160",
  },
} as const;
const arrowSizes = {
  straight: { right: [160, 24], down: [24, 160] },
  bent: { right: [160, 96], down: [96, 160] },
  curved: { right: [160, 96], down: [96, 160] },
} as const;
const arrowEnds = {
  arrow: ["round", "lineArrow"],
  point: ["round", "circleFilled"],
  "point and arrow": ["circleFilled", "lineArrow"],
} as const;

type Shape = keyof typeof arrowPaths;
type Way = "right" | "down";
type End = keyof typeof arrowEnds;

/** What stands around a design to show it: boards, notes, arrows and measures. */
export function writePresenting(kit: Kit): Pieces {
  const { script, palette, measures } = kit;
  const paper = new Paper(kit);
  const sampler = new Sampler(kit, paper);
  const pieces = new Pieces(kit);
  let left = 0;

  const sheet = (title: string, about: string, wide: number) => {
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
    const head = paper.stack(id, "head", "vertical", { gap: "space/3" }, fill);
    paper.text(head, title, "page/bold", "color/text/strong");
    paper.text(head, about, "body/regular", "color/text/2", {
      width: Math.min(wide, 720),
    });
    return id;
  };
  const field = (
    parent: number,
    title: string,
    about: string,
    size: readonly [number, number],
  ) => {
    const block = paper.stack(parent, title, "vertical", { gap: "space/6" });
    const words = paper.stack(block, "words", "vertical", { gap: "space/1" });
    paper.text(words, title, "heading/bold", "color/text/strong");
    paper.text(words, about, "note/regular", "color/text/2", {
      width: Math.min(size[0], 560),
    });
    return paper.frame(
      block,
      "pieces",
      {},
      { width: size[0], height: size[1], layout: null },
    );
  };
  const line = (
    parent: number,
    name: string,
    path: string,
    color: string,
    props: object = {},
    weight = "line/strong",
  ) => {
    const id = script.create(
      {
        parent,
        name,
        path,
        x: 0,
        y: 0,
        props: {
          fill: "none",
          stroke: "#000000",
          strokeWeight: 1.5,
          strokeJoin: "round",
          absolute: true,
          constraints: { horizontal: "scale", vertical: "scale" },
          ...props,
        },
      },
      "vector.create",
    );
    script.bind(id, "stroke", palette.id(color));
    script.bind(id, "strokeWeight", measures.id(weight));
    return id;
  };
  const row = (names: readonly string[], step: number) =>
    names.map((name, index) => ({
      name,
      at: [20 + index * step, 20] as const,
    }));

  const drawMark = (
    parent: number | undefined,
    kind = "note",
    props: object = {},
  ) => {
    const [ground, ink] = markTones[kind as keyof typeof markTones];
    const id = paper.stack(
      parent,
      "mark",
      "horizontal",
      { fill: ground, radius: "radius/button-tiny" },
      {
        height: 24,
        sizingV: "fixed",
        minWidth: 24,
        padding: [0, 6, 0, 6],
        mainAlign: "center",
        crossAlign: "center",
        ...props,
      },
    );
    return { id, number: paper.text(id, "1", "label/bold", ink) };
  };

  // Notes come first, for the boards hold some of them.
  const notes = sheet(
    "Notes",
    "A number on the design and the same number beside it. Change the kind and the texts in the panel.",
    760,
  );
  pieces.make({
    name: "Mark",
    about: "A number on the design. The note with the same number explains it.",
    parent: field(
      notes,
      "Mark",
      "Beside the first row of what it means.",
      [420, 64],
    ),
    variants: row(Object.keys(markTones), 48).map(({ name, at }) => ({
      choice: { kind: name },
      at,
    })),
    build: ({ kind }, root, parent) => {
      const { id, number } = drawMark(parent, kind, root);
      return { id, texts: { number } };
    },
  });
  pieces.make({
    name: "Note",
    about:
      "What stands beside a design: a short note, an explanation, an open question or a decision.",
    parent: field(
      notes,
      "Note",
      "As wide as its column. The number is that of a mark.",
      [760, 340],
    ),
    variants: Object.keys(noteKinds).map((kind, index) => ({
      choice: { kind },
      at: [20 + (index % 2) * 370, 20 + Math.floor(index / 2) * 150] as const,
    })),
    build({ kind }, root, parent) {
      const { mark, title, text } = noteKinds[kind as keyof typeof noteKinds];
      const id = paper.stack(
        parent,
        "note",
        "horizontal",
        {
          fill: "color/surface",
          line: "color/border",
          radius: "radius/control",
          padding: "space/8",
          gap: "space/6",
        },
        { ...root, width: 350, sizingH: "fixed" },
      );
      const own = drawMark(id, mark);
      const words = paper.stack(
        id,
        "words",
        "vertical",
        { gap: "space/2" },
        { ...fill, padding: [1, 0, 1, 0] },
      );
      if (kind === "question" || kind === "decision")
        sampler.part(
          words,
          "Badge",
          { tone: kind === "question" ? "warning" : "success" },
          { children: kind === "question" ? "Question" : "Decision" },
        );
      const heading =
        title === undefined
          ? undefined
          : paper.text(words, title, "body/bold", "color/text/strong", fill);
      const body = paper.text(words, text, "body/regular", "color/text", {
        ...fill,
        textAutoResize: "height",
      });
      return {
        id,
        texts: {
          ...(heading !== undefined && { title: heading }),
          text: body,
          number: own.number,
        },
        shown: { mark: own.id },
      };
    },
  });
  pieces.make({
    name: "Verdict",
    about: "The word above one of two designs that are compared.",
    parent: field(notes, "Verdict", "Stands above what it judges.", [760, 72]),
    variants: row(["do", "don't", "before", "after"], 150).map(
      ({ name, at }) => ({ choice: { kind: name }, at }),
    ),
    build({ kind = "" }, root, parent) {
      const id = paper.stack(
        parent,
        "verdict",
        "horizontal",
        { gap: "space/3" },
        { ...root, crossAlign: "center" },
      );
      const sign = {
        do: ["Check", "color/success/sign"],
        "don't": ["X", "color/danger/sign"],
        before: ["Clock", "color/text/3"],
        after: ["ArrowRight", "color/text/strong"],
      }[kind] as [string, string];
      const [icon, ink] = sign;
      kit.icons.place(
        { name: icon, size: 16, stroke: 1.5, color: "" },
        id,
        () => ink,
      );
      const word = `${kind[0]?.toUpperCase()}${kind.slice(1)}`;
      return {
        id,
        texts: {
          text: paper.text(id, word, "heading/bold", "color/text/strong"),
        },
      };
    },
  });

  const pair = field(
    notes,
    "Two designs beside each other",
    "The word, one line that says why, and the design on a card.",
    [760, 230],
  );
  for (const [index, [kind, why, tone]] of (
    [
      ["do", "One button stands out, the other steps back.", "ghost"],
      ["don't", "Two that stand out, and nobody knows which.", "primary"],
    ] as const
  ).entries()) {
    const column = paper.stack(
      pair,
      kind,
      "vertical",
      { gap: "space/4" },
      { x: 20 + index * 370, y: 20, width: 350, sizingH: "fixed" },
    );
    pieces.use(column, "Verdict", { kind });
    const ground = paper.stack(
      column,
      "design",
      "horizontal",
      { fill: "color/desk", radius: "radius/section", gap: "group/gap" },
      {
        ...fill,
        height: 112,
        sizingV: "fixed",
        mainAlign: "center",
        crossAlign: "center",
      },
    );
    sampler.part(ground, "Button", { tone }, { children: "Later" });
    sampler.part(ground, "Button", { tone: "primary" }, { children: "Pay" });
    paper.text(column, why, "note/regular", "color/text/2");
  }

  const lines = sheet(
    "Arrows and measures",
    "Between two layers of an auto layout an arrow takes the room there is, so it follows when a screen moves. It does not hold on to a layer: that only a board file of FigCraft can.",
    1000,
  );
  const shapes: readonly Shape[] = ["straight", "bent", "curved"];
  const ends = Object.keys(arrowEnds);
  pieces.make({
    name: "Arrow",
    about:
      "From one screen to the next, or with a point at its end from a note to its spot. Make it as wide or as high as the way; turn or mirror it for the other directions.",
    parent: field(
      lines,
      "Arrow",
      "Three shapes, two directions, and an arrow, a point or both. The label is a switch.",
      [1000, 590],
    ),
    variants: (["right", "down"] as const).flatMap((direction, down) =>
      shapes.flatMap((shape, index) =>
        ends.map((end, last) => {
          const [width, height] = arrowSizes[shape][direction];
          // Each stands in the middle of its place in the table.
          const [x, y] =
            down === 0 ? [100 + last * 200, 100] : [660 + last * 130, 100];
          return {
            choice: { shape, direction, end },
            at: [x - width / 2, y + index * 190 - height / 2] as const,
          };
        }),
      ),
    ),
    build({ shape, direction, end }, root, parent) {
      const [kind, way] = [shape as Shape, direction as Way];
      const [width, height] = arrowSizes[kind][way];
      const [startCap, endCap] = arrowEnds[end as End];
      const id = paper.frame(
        parent,
        "arrow",
        {},
        {
          ...root,
          width,
          height,
          layout: "horizontal",
          sizingH: "fixed",
          sizingV: "fixed",
          mainAlign: "center",
          crossAlign: "center",
        },
      );
      line(id, "line", arrowPaths[kind][way], "color/text/2", {
        startCap,
        endCap,
      });
      const label = paper.stack(
        id,
        "label",
        "horizontal",
        {
          fill: "color/surface",
          line: "color/border",
          radius: "radius/tag",
        },
        { padding: [2, 8, 2, 8] },
      );
      const text = paper.text(label, "Next", "label/medium", "color/text");
      return { id, texts: { label: text }, shown: { "show label": label } };
    },
  });
  const measure = "color/series/3";
  const tag = (parent: number, words: string, props: object = {}) => {
    const box = paper.stack(
      parent,
      "value",
      "horizontal",
      { fill: measure, radius: "radius/tag" },
      { padding: [1, 6, 1, 6], ...props },
    );
    return paper.text(box, words, "label/bold", "color/surface");
  };
  pieces.make({
    name: "Distance",
    about:
      "The room between two things. Make it as long as the room; the number stands beside the line, so it has room at 4 px too.",
    parent: field(
      lines,
      "Distance",
      "Laid into the gap it measures.",
      [420, 136],
    ),
    variants: [
      { choice: { direction: "across" }, at: [20, 50] },
      { choice: { direction: "down" }, at: [220, 20] },
    ],
    build({ direction }, root, parent) {
      const isAcross = direction === "across";
      const [width, height] = isAcross ? [160, 36] : [44, 96];
      const id = paper.frame(
        parent,
        "distance",
        {},
        {
          ...root,
          width,
          height,
          layout: "horizontal",
          sizingH: "fixed",
          sizingV: "fixed",
          mainAlign: isAcross ? "center" : "max",
          crossAlign: isAcross ? "max" : "center",
        },
      );
      line(
        id,
        "line",
        isAcross
          ? "M0.5 0V12M0.5 6H159.5M159.5 0V12"
          : "M0 0.5H12M6 0.5V95.5M0 95.5H12",
        measure,
        {
          constraints: isAcross
            ? { horizontal: "scale", vertical: "top" }
            : { horizontal: "left", vertical: "scale" },
        },
        "line/thin",
      );
      return { id, texts: { value: tag(id, isAcross ? "24" : "16") } };
    },
  });
  pieces.make({
    name: "Size",
    about: "Width and height of what it lies under.",
    parent: field(lines, "Size", "Under the lower edge.", [200, 64]),
    variants: [{ choice: {}, at: [20, 20] }],
    build(_, root, parent) {
      const id = paper.stack(
        parent,
        "size",
        "horizontal",
        { fill: measure, radius: "radius/tag" },
        { ...root, padding: [1, 6, 1, 6] },
      );
      return {
        id,
        texts: {
          value: paper.text(id, "343 × 56", "label/bold", "color/surface"),
        },
      };
    },
  });
  pieces.make({
    name: "Corner",
    about:
      "Lies on the upper left corner and says how round it is. Drawn for the token of 20; for another corner it is made larger or smaller by the same share.",
    parent: field(
      lines,
      "Corner",
      "On an upper left corner. The number is that of the token. Drawn for 20, and made larger or smaller for others.",
      [560, 96],
    ),
    variants: [{ choice: {}, at: [20, 20] }],
    build(_, root, parent) {
      const id = paper.stack(
        parent,
        "corner",
        "horizontal",
        {},
        {
          ...root,
          width: 77,
          height: 45,
          sizingH: "fixed",
          sizingV: "fixed",
        },
      );
      line(id, "line", "M0 45V37C0 3.4 3.4 0 37 0H45", measure);
      const value = tag(id, "20", {
        absolute: true,
        x: 49,
        y: -10,
        constraints: { horizontal: "scale", vertical: "top" },
      });
      return { id, texts: { value } };
    },
  });
  const shown = field(
    lines,
    "Notes and measures at work",
    "An arrow leads from a note to its spot. Measures lie over the design, in a frame of their own.",
    [1000, 256],
  );
  const ground = paper.frame(
    shown,
    "design",
    { fill: "color/desk", radius: "radius/section" },
    { x: 0, y: 0, width: 1000, height: 256, layout: null },
  );
  const card = paper.stack(
    ground,
    "card",
    "vertical",
    {
      fill: "color/surface",
      line: "color/border/panel",
      radius: "radius/card",
      padding: "space/12",
      gap: "space/8",
    },
    { x: 540, y: 40, width: 400, sizingH: "fixed" },
  );
  paper.text(card, "Pay two bills?", "title/bold", "color/text/strong");
  paper.text(
    card,
    "$1,558.50 leaves the account today.",
    "body/regular",
    "color/text/2",
  );
  const pay = paper.stack(
    card,
    "foot",
    "horizontal",
    { gap: "group/gap" },
    { ...fill, mainAlign: "max" },
  );
  sampler.part(pay, "Button", { tone: "ghost" }, { children: "Cancel" });
  sampler.part(pay, "Button", { tone: "primary" }, { children: "Pay" });
  pieces.use(
    ground,
    "Note",
    { kind: "explanation" },
    {
      title: "The sum stands in the question",
      text: "Nobody has to look back at the list before paying.",
      mark: false,
    },
    { x: 40, y: 67, width: 320 },
  );
  pieces.use(
    ground,
    "Arrow",
    { shape: "straight", direction: "right", end: "point" },
    { "show label": false },
    { x: 366, y: 108, width: 190 },
  );
  const over = (
    name: string,
    choice: Readonly<Record<string, string>>,
    value: string,
    [x, y, width, height]: readonly [number, number, number?, number?],
  ) =>
    pieces.use(
      ground,
      name,
      choice,
      { value },
      {
        x,
        y,
        ...(width !== undefined && { width }),
        ...(height !== undefined && { height }),
      },
    );
  const larger = 34 / 20;
  over("Corner", {}, "34", [540, 40, 77 * larger, 45 * larger]);
  over("Distance", { direction: "across" }, "24", [916, 98, 24]);
  over("Distance", { direction: "down" }, "16", [826, 131, 44, 16]);
  over("Size", {}, "400 × 168", [706, 216]);

  const boards = sheet(
    "Boards",
    "A ground with a title, one line and the state of the work, and the screens in it. Put your own screens into the slot; a file for another program takes a copy of an example instead, for a .fig leaves out what is in a slot.",
    1620,
  );
  pieces.make({
    name: "Board head",
    about: "Title, one line, state and date of a board.",
    parent: field(
      boards,
      "Board head",
      "As wide as the board it stands in.",
      [1400, 176],
    ),
    variants: Object.keys(states).map((state, index) => ({
      choice: { state },
      at: [20 + (index % 2) * 690, 20 + Math.floor(index / 2) * 76] as const,
    })),
    build({ state }, root, parent) {
      const id = paper.stack(
        parent,
        "head",
        "horizontal",
        { gap: "space/12" },
        { ...root, width: 660, sizingH: "fixed", crossAlign: "center" },
      );
      const words = paper.stack(
        id,
        "words",
        "vertical",
        { gap: "space/1" },
        fill,
      );
      const title = paper.text(
        words,
        "Pay a bill",
        "page/bold",
        "color/text/strong",
        fill,
      );
      const about = paper.text(
        words,
        "From the list to the receipt, in four steps.",
        "body/regular",
        "color/text/2",
        fill,
      );
      const side = paper.stack(
        id,
        "state",
        "horizontal",
        { gap: "space/6" },
        { crossAlign: "center" },
      );
      const word = state ?? "";
      const badge = sampler.part(
        side,
        "Badge",
        { tone: states[word as keyof typeof states], size: "row" },
        { children: `${word[0]?.toUpperCase()}${word.slice(1)}` },
      );
      // On the ground of a board the quiet one of a badge would not be seen.
      if (badge !== undefined)
        script.bind(badge, "fill", palette.id("color/fill"));
      const date = paper.text(side, "March 12", "note/regular", "color/text/2");
      return {
        id,
        texts: { title, about, date },
        shown: { "show date": date },
      };
    },
  });
  const devices = paper.stack(boards, "devices", "horizontal", {
    gap: "space/16",
  });
  pieces.make({
    name: "Phone",
    about: "A plain phone around a screen.",
    parent: field(
      devices,
      "Phone",
      "390 wide inside. The screen is a slot.",
      [446, 480],
    ),
    variants: [{ choice: {}, at: [20, 20] }],
    build(_, root, parent) {
      const { id, screen } = phone(paper, parent, "phone", root, 420);
      return { id, slots: { screen } };
    },
  });
  pieces.make({
    name: "Browser",
    about: "A plain window of a browser around a page.",
    parent: field(
      devices,
      "Browser",
      "The page is a slot, and the address a text.",
      [1000, 480],
    ),
    variants: [{ choice: {}, at: [20, 20] }],
    build(_, root, parent) {
      const id = paper.stack(
        parent,
        "browser",
        "vertical",
        {
          fill: "color/surface",
          line: "color/border/strong",
          radius: "radius/section",
        },
        { ...root, width: 960, sizingH: "fixed", clip: true },
      );
      const bar = paper.stack(
        id,
        "bar",
        "horizontal",
        { fill: "color/sunken", gap: "space/3" },
        {
          ...fill,
          height: 48,
          sizingV: "fixed",
          crossAlign: "center",
          padding: [0, 20, 0, 20],
        },
      );
      for (const name of ["one", "two", "three"])
        paper.frame(
          bar,
          name,
          { fill: "color/border/hover", radius: "radius/bar" },
          { width: 10, height: 10, layout: null },
        );
      const address = paper.stack(
        bar,
        "address",
        "horizontal",
        { fill: "color/surface", radius: "radius/button-compact" },
        {
          ...fill,
          height: 28,
          sizingV: "fixed",
          mainAlign: "center",
          crossAlign: "center",
        },
      );
      const text = paper.text(
        address,
        "bills.example.com",
        "note/regular",
        "color/text/2",
      );
      // As wide as the three points, so that the address stands in the middle.
      paper.frame(bar, "balance", {}, { width: 42, height: 10, layout: null });
      const page = paper.stack(
        id,
        "page",
        "vertical",
        { padding: "space/12" },
        { ...fill, minHeight: 380 },
      );
      return { id, texts: { address: text }, slots: { page } };
    },
  });
  pieces.make({
    name: "Board",
    about:
      "A ground for one or several screens. Its size is that of the first screen; it grows with what is put in.",
    parent: field(
      boards,
      "Board",
      "Phone, tablet, desk, and free for everything else. Screens stand 32 px apart.",
      [1620, 2560],
    ),
    variants: [
      { choice: { size: "phone" }, at: [20, 20] },
      { choice: { size: "free" }, at: [20, 952] },
      { choice: { size: "tablet" }, at: [716, 20] },
      { choice: { size: "desk" }, at: [20, 1552] },
    ],
    build({ size }, root, parent) {
      const [width, height] = screens[size as keyof typeof screens];
      const id = paper.stack(
        parent,
        "board",
        "vertical",
        {
          fill: "color/desk",
          radius: "radius/sheet",
          padding: "space/16",
          gap: "space/12",
        },
        { ...root, minWidth: 656 },
      );
      pieces.use(id, "Board head", { state: "draft" }, {}, fill);
      const slot = paper.stack(id, "screens", "horizontal", {
        gap: "space/16",
      });
      const place = paper.stack(
        slot,
        "screen",
        "vertical",
        {
          fill: "color/surface",
          line: "color/border",
          radius: size === "phone" ? "radius/dialog" : "radius/section",
        },
        {
          width,
          height,
          sizingH: "fixed",
          sizingV: "fixed",
          mainAlign: "center",
          crossAlign: "center",
        },
      );
      paper.text(place, `${width} × ${height}`, "note/regular", "color/text/3");
      paper.hug(id);
      return { id, slots: { screens: slot } };
    },
  });

  writeOrder(kit, sheet);
  script.flush();
  return pieces;
}

/** A plain phone: a ground of 8 px around a screen, whose corners run beside those of the ground. */
export function phone(
  paper: Paper,
  parent: number | undefined,
  name: string,
  props: Readonly<Record<string, unknown>> = {},
  height = 720,
) {
  const id = paper.stack(
    parent,
    name,
    "vertical",
    {
      fill: "color/sunken",
      line: "color/border/strong",
      radius: "radius/sheet",
      padding: "space/4",
    },
    props,
  );
  const screen = paper.stack(
    id,
    "screen",
    "vertical",
    {
      fill: "color/surface",
      radius: "radius/dialog",
      padding: "space/10",
      gap: "space/8",
    },
    { width: 390, height, sizingH: "fixed", sizingV: "fixed" },
  );
  return { id, screen };
}

/** How the pages and layers of a file may be called, as a picture of its lists. */
function writeOrder(
  kit: Kit,
  sheet: (title: string, about: string, wide: number) => number,
) {
  const paper = new Paper(kit);
  const id = sheet(
    "A file in order",
    "Whoever opens the file finds the state of the work without asking.",
    860,
  );
  const lists = paper.stack(id, "lists", "horizontal", { gap: "space/12" });
  const columns = [
    [
      "Pages",
      [
        "Cover",
        "Agreed",
        "In review",
        "Drafts",
        "Parts of this project",
        "Archive",
      ],
      "By the state of the work, what counts first. Nothing is deleted, it goes to the archive.",
    ],
    [
      "Sections on a page",
      ["1 Bills", "2 Pay a bill", "3 Receipts", "Open questions"],
      "One for each task of the user, in the order in which it is done, from left to right.",
    ],
    [
      "Frames in a section",
      [
        "Pay a bill / 1 List",
        "Pay a bill / 2 Review",
        "Pay a bill / 3 Code",
        "Pay a bill / 3 Code, wrong",
      ],
      "Task, step, and the state if it is another than the usual one.",
    ],
  ] as const;
  for (const [title, names, about] of columns) {
    const column = paper.stack(
      lists,
      title,
      "vertical",
      { gap: "space/6" },
      { width: 268, sizingH: "fixed" },
    );
    paper.text(column, title, "heading/bold", "color/text/strong");
    const list = paper.stack(
      column,
      "names",
      "vertical",
      {
        fill: "color/subtle",
        radius: "radius/control",
        padding: "space/3",
      },
      fill,
    );
    for (const [index, name] of names.entries()) {
      const line = paper.stack(
        list,
        name,
        "horizontal",
        index === 0
          ? { fill: "color/accent/tint", radius: "radius/button-compact" }
          : {},
        {
          ...fill,
          height: 32,
          sizingV: "fixed",
          crossAlign: "center",
          padding: [0, 12, 0, 12],
        },
      );
      paper.text(
        line,
        name,
        index === 0 ? "note/bold" : "note/regular",
        index === 0 ? "color/on/accent-tint" : "color/text",
      );
    }
    paper.text(column, about, "note/regular", "color/text/2", { width: 268 });
  }
}
