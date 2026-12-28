import type { Kit } from "../kit/components";
import { Paper } from "../kit/paper";
import type { Pieces } from "../kit/pieces";
import { phone, type states } from "./presenting";
import { Sampler } from "./sampler";

const fill = { sizingH: "fill" };

interface Bill {
  readonly title: string;
  readonly description: string;
  readonly cell: string;
  readonly selected?: boolean;
}

const bills: readonly Bill[] = [
  { title: "Northwind Trading", description: "Due Mar 12", cell: "$1,240.00" },
  { title: "Alder Office Supply", description: "Due Mar 14", cell: "$318.50" },
  { title: "Harbor Logistics", description: "Due Mar 20", cell: "$2,075.00" },
  { title: "Birch Print Shop", description: "Due Mar 27", cell: "$96.20" },
];

/** Three boards made of real parts, to be copied and filled with one's own screens. */
export function writeExamples(kit: Kit, pieces: Pieces) {
  const { script } = kit;
  const paper = new Paper(kit);
  const sampler = new Sampler(kit, paper);

  const page = paper.stack(
    undefined,
    "Boards",
    "vertical",
    {},
    { x: 0, y: 0, gap: 96 },
  );
  const made: number[] = [];
  const board = (
    title: string,
    about: string,
    state: keyof typeof states,
    date: string,
  ) => {
    const id = paper.stack(page, title, "vertical", {
      fill: "color/desk",
      radius: "radius/sheet",
      padding: "space/16",
      gap: "space/16",
    });
    pieces.use(id, "Board head", { state }, { title, about, date }, fill);
    made.push(id);
    return id;
  };
  /** Holds one thing of a screen, and a number in the middle of its first row. */
  const marked = (parent: number, number: string, firstRow: number) => {
    const id = paper.stack(parent, `with ${number}`, "vertical", {}, fill);
    return {
      id,
      mark: () =>
        pieces.use(
          id,
          "Mark",
          { kind: "note" },
          { number },
          {
            absolute: true,
            x: -36,
            y: (firstRow - 24) / 2,
            constraints: { horizontal: "left", vertical: "top" },
          },
        ),
    };
  };
  const top = (screen: number, title: string, icon?: string) => {
    const head = paper.stack(
      screen,
      "top",
      "horizontal",
      { gap: "space/4" },
      { ...fill, crossAlign: "center", minHeight: 36 },
    );
    if (icon !== undefined)
      sampler.part(
        head,
        "IconButton",
        { tone: "plain" },
        { children: kit.icons.id(icon) as unknown as string },
      );
    paper.text(head, title, "title/bold", "color/text/strong", fill);
    return head;
  };
  const rows = (parent: number, shown: readonly Bill[]) => {
    const list = paper.stack(
      parent,
      "bills",
      "vertical",
      { gap: "menu/gap" },
      fill,
    );
    for (const { title, description, cell, selected = false } of shown)
      sampler.part(
        list,
        "ListItem",
        { selected: String(selected) },
        {
          title,
          description,
          cell,
          "show description": true,
          "show cell": true,
        },
        fill,
      );
    return list;
  };
  const sum = (parent: number, name: string, value: string) => {
    const row = paper.stack(
      parent,
      "sum",
      "horizontal",
      { gap: "space/4" },
      { ...fill, crossAlign: "baseline", padding: [0, 12, 0, 12] },
    );
    paper.text(row, name, "body/regular", "color/text/2", fill);
    paper.text(row, value, "title/bold", "color/text/strong");
    return row;
  };
  const room = (parent: number) =>
    paper.frame(
      parent,
      "room",
      {},
      { layout: null, height: 8, ...fill, sizingV: "fill" },
    );
  const wide = (parent: number, tone: string, children: string) =>
    sampler.part(parent, "Button", { tone }, { children }, fill);

  const explained = board(
    "Bills on a phone",
    "The first screen after opening. Four things about it are worth a word.",
    "for review",
    "March 12",
  );
  const beside = paper.stack(
    explained,
    "screen and notes",
    "horizontal",
    {},
    { gap: 64, padding: [0, 0, 0, 32] },
  );
  const { screen } = phone(paper, beside, "Bills / List", {}, 600);
  top(screen, "Bills");
  const one = marked(screen, "1", 36);
  sampler.part(one.id, "SegmentedControl", {}, {}, fill);
  one.mark();
  const two = marked(screen, "2", 56);
  rows(
    two.id,
    bills.map((bill, index) => ({ ...bill, selected: index < 2 })),
  );
  two.mark();
  room(screen);
  const three = marked(screen, "3", 28);
  sum(three.id, "2 chosen", "$1,558.50");
  three.mark();
  const four = marked(screen, "4", 36);
  wide(four.id, "primary", "Pay 2 bills");
  four.mark();
  const notes = paper.stack(
    beside,
    "notes",
    "vertical",
    { gap: "space/8" },
    { width: 380, sizingH: "fixed" },
  );
  const note = (
    parent: number,
    kind: string,
    [title, text]: readonly [string, string],
    number?: string,
  ) =>
    pieces.use(
      parent,
      "Note",
      { kind },
      {
        title,
        text,
        ...(number === undefined ? { mark: false } : { number }),
      },
      fill,
    );
  const explanations = [
    [
      "The week comes first",
      "Most bills are paid once a week. Day and month are one press away.",
    ],
    [
      "What is due is chosen already",
      "Both bills of this week are on gold. A press takes one out again.",
    ],
    [
      "The sum follows the choice",
      "It stands right above the button, so nobody has to add it up.",
    ],
    [
      "The button says what it does",
      "The number in it is that of the chosen bills. With none chosen it is disabled.",
    ],
  ] as const;
  for (const [index, words] of explanations.entries())
    note(notes, "explanation", words, String(index + 1));
  note(notes, "question", [
    "What if a bill is overdue?",
    "It could stand first, or carry a badge where it is.",
  ]);

  const flow = board(
    "Pay a bill",
    "From the list to the receipt, in four steps.",
    "agreed",
    "March 12",
  );
  const steps = paper.stack(
    flow,
    "steps",
    "horizontal",
    { gap: "space/4" },
    { crossAlign: "center" },
  );
  const step = (name: string) => phone(paper, steps, name, {}, 560).screen;
  const next = (label: string) =>
    pieces.use(
      steps,
      "Arrow",
      { shape: "straight", direction: "right", end: "arrow" },
      { label },
      { width: 176 },
    );

  const list = step("Pay a bill / 1 List");
  top(list, "Bills");
  rows(
    list,
    bills.map((bill, index) => ({ ...bill, selected: index < 2 })),
  );
  room(list);
  sum(list, "2 chosen", "$1,558.50");
  wide(list, "primary", "Pay 2 bills");
  next("Pay 2 bills");

  const review = step("Pay a bill / 2 Review");
  top(review, "Review", "ChevronLeft");
  rows(review, bills.slice(0, 2));
  const from = paper.stack(
    review,
    "account",
    "vertical",
    { gap: "space/3" },
    fill,
  );
  paper.text(from, "Pay from", "label/bold", "color/text/strong");
  sampler.part(
    from,
    "SelectTrigger",
    { filled: "true" },
    { value: "Current account" },
    fill,
  );
  const receipt = paper.stack(
    review,
    "setting",
    "horizontal",
    { gap: "space/4" },
    { ...fill, crossAlign: "center" },
  );
  sampler.part(receipt, "Checkbox", { checked: "true" });
  paper.text(receipt, "Send receipts", "body/regular", "color/text", fill);
  room(review);
  sum(review, "Total", "$1,558.50");
  wide(review, "primary", "Continue");
  next("Continue");

  const code = step("Pay a bill / 3 Code");
  top(code, "Enter the code", "ChevronLeft");
  paper.text(
    code,
    "We sent six digits to your phone. They hold for ten minutes.",
    "body/regular",
    "color/text/2",
    { ...fill, textAutoResize: "height" },
  );
  sampler.part(
    code,
    "Input",
    { size: "large", filled: "true", state: "focus" },
    { value: "204 816" },
    fill,
  );
  sampler.part(
    code,
    "Button",
    { tone: "plain" },
    { children: "Send a new code" },
  );
  room(code);
  wide(code, "primary", "Pay $1,558.50");
  next("Pay");

  const paid = step("Pay a bill / 4 Paid");
  const middle = paper.stack(
    paid,
    "message",
    "vertical",
    { gap: "space/6" },
    {
      ...fill,
      sizingV: "fill",
      mainAlign: "center",
      crossAlign: "center",
    },
  );
  const sign = paper.stack(
    middle,
    "sign",
    "horizontal",
    { fill: "color/success", radius: "radius/control" },
    {
      width: 56,
      height: 56,
      sizingH: "fixed",
      sizingV: "fixed",
      mainAlign: "center",
      crossAlign: "center",
    },
  );
  kit.icons.place(
    { name: "Check", size: 24, stroke: 2, color: "" },
    sign,
    () => "color/on/solid",
  );
  const words = paper.stack(
    middle,
    "words",
    "vertical",
    { gap: "space/1" },
    { crossAlign: "center" },
  );
  paper.text(words, "$1,558.50 paid", "title/bold", "color/text/strong");
  paper.text(
    words,
    "The receipts are in your inbox.",
    "body/regular",
    "color/text/2",
  );
  wide(paid, "ghost", "Back to the bills");

  const compared = board(
    "Reminders before a bill is due",
    "The same setting twice. Most people we asked want one reminder, and nobody all four.",
    "for review",
    "March 18",
  );
  const both = paper.stack(compared, "versions", "horizontal", {}, { gap: 48 });
  const version = (name: string, kind: string, words: string) => {
    const column = paper.stack(both, name, "vertical", { gap: "space/6" });
    pieces.use(column, "Verdict", { kind }, { text: words });
    return paper.stack(
      column,
      "card",
      "vertical",
      {
        fill: "color/surface",
        line: "color/border/panel",
        radius: "radius/card",
        padding: "space/12",
        gap: "space/8",
      },
      { width: 440, height: 316, sizingH: "fixed", sizingV: "fixed" },
    );
  };
  const foot = (
    parent: number,
    buttons: readonly (readonly [string, string])[],
  ) => {
    room(parent);
    const row = paper.stack(
      parent,
      "foot",
      "horizontal",
      { gap: "group/gap" },
      { ...fill, mainAlign: "max" },
    );
    for (const [tone, children] of buttons)
      sampler.part(row, "Button", { tone }, { children });
  };
  const today = version("Version A", "before", "Version A, today");
  paper.text(today, "Reminders", "title/bold", "color/text/strong");
  for (const [index, words] of [
    "Two weeks before",
    "One week before",
    "Three days before",
    "On the day",
  ].entries()) {
    const row = paper.stack(
      today,
      words,
      "horizontal",
      { gap: "space/4" },
      { ...fill, crossAlign: "center" },
    );
    paper.text(row, words, "body/regular", "color/text", fill);
    sampler.part(row, "Switch", { checked: String(index === 1) });
  }
  foot(today, [
    ["secondary", "Cancel"],
    ["secondary", "Save"],
  ]);
  const better = version("Version B", "after", "Version B, recommended");
  paper.text(better, "Remind me", "title/bold", "color/text/strong");
  sampler.part(better, "SegmentedControl", {}, {}, fill);
  paper.text(
    better,
    "One message, a week before a bill is due, at nine.",
    "body/regular",
    "color/text/2",
    { ...fill, textAutoResize: "height" },
  );
  const also = paper.stack(
    better,
    "setting",
    "horizontal",
    { gap: "space/4" },
    { ...fill, crossAlign: "center" },
  );
  sampler.part(also, "Checkbox", { checked: "true" });
  paper.text(also, "Again on the day", "body/regular", "color/text", fill);
  foot(better, [
    ["ghost", "Cancel"],
    ["primary", "Save"],
  ]);
  const reasons = paper.stack(
    both,
    "reasons",
    "vertical",
    { gap: "space/8" },
    { width: 380, sizingH: "fixed", padding: [36, 0, 0, 0] },
  );
  note(reasons, "explanation", [
    "We recommend version B",
    "One choice instead of four switches, and one button that stands out.",
  ]);
  note(reasons, "explanation", [
    "What it costs",
    "Two reminders before the day are no longer possible. Two of forty people have them now.",
  ]);
  for (const id of made) paper.hug(id);
  script.flush();
}
