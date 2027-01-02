"use client";

import {
  Check,
  Download,
  FilePlus2,
  FileText,
  GripVertical,
  History,
  MapPin,
  MessageSquarePlus,
  Pencil,
  Plus,
  Presentation,
  ScrollText,
  Trash2,
  Undo2,
} from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { ChatThread, ChatThreadItem } from "@/registry/mochi/ui/chat-thread";
import { Composer } from "@/registry/mochi/ui/composer";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { InlineEdit } from "@/registry/mochi/ui/inline-edit";
import { Marker } from "@/registry/mochi/ui/marker";
import { Message, MessageContent } from "@/registry/mochi/ui/message";
import { Page } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { followPointer } from "@/registry/mochi/ui/pointer-drag";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/mochi/ui/popover";
import {
  ChangedText,
  ChangeSummary,
  ProposedChange,
} from "@/registry/mochi/ui/proposed-change";
import { RadioGroup, RadioTile } from "@/registry/mochi/ui/radio-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/mochi/ui/resizable";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { ShimmerText } from "@/registry/mochi/ui/shimmer-text";
import {
  SkeletonGroup,
  SkeletonShape,
} from "@/registry/mochi/ui/skeleton-shape";
import { Spinner } from "@/registry/mochi/ui/spinner";
import { StepTrack } from "@/registry/mochi/ui/step-track";
import { Suggestion, SuggestionList } from "@/registry/mochi/ui/suggestion";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";
import { VersionList } from "@/registry/mochi/ui/version-list";

interface Item {
  readonly head: string;
  readonly body?: string;
  readonly mark?: string;
}

interface Figure {
  readonly value: string;
  readonly unit: string;
  readonly label: string;
}

type Block = { readonly id: string } & (
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "figures"; readonly items: readonly Figure[] }
  | {
      readonly kind: "list";
      readonly look: "points" | "columns";
      readonly items: readonly Item[];
    }
  | { readonly kind: "table"; readonly rows: readonly (readonly string[])[] }
  | {
      readonly kind: "chart";
      readonly look: "bars" | "line";
      readonly name: string;
      readonly unit: string;
      readonly labels: readonly string[];
      readonly values: readonly number[];
    }
);

interface Sheet {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly Block[];
}

type Kind = "pptx" | "docx" | "pdf";

interface OutlineItem {
  readonly id: string;
  readonly title: string;
  readonly line: string;
}

interface Place {
  readonly page: string;
  readonly block?: string;
}

interface Change {
  readonly id: string;
  readonly page: string;
  readonly blocks: readonly string[];
  readonly label: string;
  // What is read in the conversation: the words before and after, or a line about them.
  readonly words: { readonly before: string; readonly after: string } | string;
  readonly apply: (pages: readonly Sheet[]) => readonly Sheet[];
}

interface Remark {
  readonly text: string;
  readonly place?: Place | undefined;
}

type Entry = { readonly id: string } & (
  | {
      readonly kind: "user";
      readonly text: string;
      readonly place?: string | undefined;
    }
  | {
      readonly kind: "agent";
      readonly text: string;
      readonly offers?: readonly string[];
    }
  | {
      readonly kind: "changes";
      readonly remark: string;
      readonly changes: readonly Change[];
      readonly state: "open" | "taken" | "left";
    }
  | { readonly kind: "stopped" }
);

interface Version {
  readonly id: string;
  readonly name: string;
  readonly at: number;
  readonly byAgent: boolean;
  readonly extent: string;
  readonly pages: readonly Sheet[];
}

type Task = "read" | "plan" | "make" | "mend";

interface Work {
  readonly stage: "start" | "direction" | "outline" | "making" | "done";
  readonly kind: Kind;
  readonly entries: readonly Entry[];
  readonly asked: boolean;
  readonly direction: Readonly<Record<string, string>>;
  readonly outline: readonly OutlineItem[];
  readonly drawing?: string | undefined;
  readonly pages: readonly Sheet[];
  readonly waiting: readonly Remark[];
  readonly versions: readonly Version[];
  readonly shown?: string | undefined;
  readonly busy?: Task | undefined;
  readonly unfinished?: Task | undefined;
}

const emptyWork: Work = {
  stage: "start",
  kind: "pptx",
  entries: [],
  asked: false,
  direction: { reader: "board", goal: "decide", length: "full" },
  outline: [],
  pages: [],
  waiting: [],
  versions: [],
};

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      window.clearTimeout(timer);
      reject(new Error("stopped"));
    });
  });

const replaced = (
  pages: readonly Sheet[],
  id: string,
  change: (page: Sheet) => Sheet,
) => pages.map((page) => (page.id === id ? change(page) : page));

const withBlock = (
  page: Sheet,
  id: string,
  next: Block | undefined,
): Sheet => ({
  ...page,
  blocks: page.blocks.flatMap((block) =>
    block.id !== id ? [block] : next === undefined ? [] : [next],
  ),
});

const openChanges = (entries: readonly Entry[]) =>
  entries.flatMap((entry) =>
    entry.kind === "changes" && entry.state === "open" ? entry.changes : [],
  );

const proposedOf = ({ pages, entries }: Work) =>
  openChanges(entries).reduce((now, change) => change.apply(now), pages);

function withText(page: Sheet, id: string, field: string, text: string): Sheet {
  if (id === "title") return { ...page, title: text };
  const write = (value: unknown, path: readonly string[]): unknown => {
    const [key, ...rest] = path;
    if (key === undefined) {
      if (typeof value !== "number") return text;
      const figure = Number(text.normalize("NFKC"));
      return Number.isFinite(figure) && figure >= 0 ? figure : value;
    }
    if (Array.isArray(value))
      return value.map((each: unknown, index) =>
        String(index) === key ? write(each, rest) : each,
      );
    const record = value as Readonly<Record<string, unknown>>;
    return { ...record, [key]: write(record[key], rest) };
  };
  return {
    ...page,
    blocks: page.blocks.map((block) =>
      block.id === id ? (write(block, field.split(".")) as Block) : block,
    ),
  };
}

const wordsOf = (block: Block): string => {
  switch (block.kind) {
    case "text":
      return block.text;
    case "figures":
      return block.items
        .map(({ label, value, unit }) => `${label} ${value} ${unit}`)
        .join("\n");
    case "list":
      return block.items.map(({ head }) => head).join("\n");
    case "table":
      return block.rows.map(([name]) => name).join("\n");
    case "chart":
      return block.name;
  }
};

export function useProposal(): readonly Sheet[] {
  return [
    {
      id: "cover",
      title: "Moving phone and fax orders online",
      blocks: [
        {
          id: "lead",
          kind: "text",
          text: "Less typing, and 135 hours back every month",
        },
        { id: "to", kind: "text", text: "For Larkfield Foods" },
        { id: "from", kind: "text", text: "Tidewell Process Design" },
        { id: "date", kind: "text", text: "January 14, 2027" },
      ],
    },
    {
      id: "situation",
      title: "Typing in orders takes 180 hours a month",
      blocks: [
        {
          id: "figures",
          kind: "figures",
          items: [
            {
              value: "1,800",
              unit: "orders",
              label: "By phone and fax each month",
            },
            { value: "180", unit: "hours", label: "Spent reading and typing" },
            {
              value: "36",
              unit: "orders",
              label: "Reshipped after typing errors",
            },
          ],
        },
        {
          id: "why",
          kind: "text",
          text: "Orders pile up between 7 and 9 in the morning. Four people type them in one at a time, about six minutes each, and busy seasons mean overtime.",
        },
      ],
    },
    {
      id: "solution",
      title: "Customer orders go straight into your system",
      blocks: [
        {
          id: "intro",
          kind: "text",
          text: "Each customer gets an order page, and orders are entered automatically. Anyone who prefers fax can keep it, because faxes are read for you.",
        },
        {
          id: "points",
          kind: "list",
          look: "points",
          items: [
            {
              head: "Usual items and last quantities are listed, so ordering takes a minute",
            },
            {
              head: "Item codes and prices are checked, then entered every 10 minutes",
            },
            {
              head: "Faxes are read automatically and checked on screen by your team",
            },
            {
              head: "Shortages and unusual quantities are flagged before entry",
            },
            {
              head: "We notify your customers and answer their questions for a month",
            },
          ],
        },
      ],
    },
    {
      id: "compare",
      title: "Switching everyone pays off fastest",
      blocks: [
        {
          id: "table",
          kind: "table",
          rows: [
            ["", "As it is", "Top 20 only", "Everyone"],
            ["Entry time", "180 h a month", "105 h a month", "45 h a month"],
            ["Errors", "36 a month", "20 a month", "5 or fewer"],
            ["Customer effort", "None", "Notify 20", "Notify in stages"],
            ["Start", "Now", "March", "April"],
          ],
        },
      ],
    },
    {
      id: "effect",
      title: "Entry time drops to a quarter in six months",
      blocks: [
        {
          id: "chart",
          kind: "chart",
          look: "bars",
          name: "Entry time per month",
          unit: "hours",
          labels: ["Now", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
          values: [180, 150, 118, 90, 68, 52, 45],
        },
        {
          id: "saved",
          kind: "figures",
          items: [
            {
              value: "135",
              unit: "hours",
              label: "Saved each month by September",
            },
          ],
        },
        {
          id: "note",
          kind: "text",
          text: "Your team can use that time to suggest substitutes and call customers whose orders have slowed.",
        },
      ],
    },
    {
      id: "schedule",
      title: "Decide in January and start in April",
      blocks: [
        {
          id: "steps",
          kind: "list",
          look: "columns",
          items: [
            {
              mark: "Jan",
              head: "Set the scope",
              body: "We pick the first customers together",
            },
            {
              mark: "Feb",
              head: "Connect",
              body: "We link your current system",
            },
            {
              mark: "Mar",
              head: "Pilot with five",
              body: "Two weeks of real orders",
            },
            {
              mark: "Apr",
              head: "Go live",
              body: "Everyone moves over in three months",
            },
          ],
        },
      ],
    },
  ];
}

function useAgent() {
  const proposal = useProposal();

  const nameOf = (pages: readonly Sheet[], { page, block }: Place) => {
    const at = pages.findIndex(({ id }) => id === page);
    const number = at + 1;
    if (block === undefined) return `Page ${number}`;
    const found = pages[at]?.blocks.find(({ id }) => id === block);
    switch (found?.kind) {
      case "text":
        return `Text on page ${number}`;
      case "figures":
        return `Figures on page ${number}`;
      case "list":
        return `Points on page ${number}`;
      case "table":
        return `Table on page ${number}`;
      case "chart":
        return `Chart on page ${number}`;
      default:
        return `Heading on page ${number}`;
    }
  };

  const shorterOf = (block: Block): Block | undefined => {
    const pairs = [
      [
        "Orders pile up between 7 and 9 in the morning. Four people type them in one at a time, about six minutes each, and busy seasons mean overtime.",
        "Four people type in the morning orders, about six minutes each.",
      ],
      [
        "Each customer gets an order page, and orders are entered automatically. Anyone who prefers fax can keep it, because faxes are read for you.",
        "Customers order online or by fax, and entry is automatic.",
      ],
      [
        "Your team can use that time to suggest substitutes and call customers whose orders have slowed.",
        "That time can go back to your customers.",
      ],
    ] as const;
    if (block.kind === "text") {
      const [, text] = pairs.find(([long]) => long === block.text) ?? [];
      return text === undefined ? undefined : { ...block, text };
    }
    if (block.kind !== "list") return undefined;
    const items = block.items.map((item) => {
      const at = [
        {
          head: "Usual items and last quantities are listed, so ordering takes a minute",
        },
        {
          head: "Item codes and prices are checked, then entered every 10 minutes",
        },
        {
          head: "Faxes are read automatically and checked on screen by your team",
        },
        { head: "Shortages and unusual quantities are flagged before entry" },
        {
          head: "We notify your customers and answer their questions for a month",
        },
      ].findIndex(({ head }) => head === item.head);
      return (
        [
          { head: "Ordering takes a minute" },
          { head: "Checked and entered every 10 minutes" },
          { head: "Faxes read, then checked on screen" },
          { head: "Shortages flagged before entry" },
          { head: "We handle customer questions" },
        ][at] ?? item
      );
    });
    return items.every((item, index) => item === block.items[index])
      ? undefined
      : { ...block, items };
  };

  const answersTo = (pages: readonly Sheet[], place?: Place) => {
    const places = pages.flatMap((page) =>
      page.blocks.map((block) => ({ page, block })),
    );
    const inPlace = places.filter(
      ({ page, block }) =>
        place === undefined ||
        (place.page === page.id &&
          (place.block === undefined || place.block === block.id)),
    );
    const change = (
      page: Sheet,
      block: Block,
      next: Block | undefined,
      words: Change["words"],
      also?: string,
    ): Change => ({
      id: crypto.randomUUID(),
      page: page.id,
      blocks: also === undefined ? [block.id] : [block.id, also],
      label: nameOf(pages, { page: page.id, block: block.id }),
      words,
      apply: (now) =>
        replaced(now, page.id, (one) =>
          withBlock(
            also === undefined ? one : withBlock(one, also, undefined),
            block.id,
            next,
          ),
        ),
    });
    const answers: {
      readonly offer: string;
      readonly words: string;
      readonly said: string;
      readonly changes: readonly Change[];
    }[] = [];
    for (const { page, block } of inPlace) {
      if (
        block.kind === "table" &&
        block.rows[0]?.length === 4 &&
        !block.rows.some(([name]) => name === "Cost")
      )
        answers.push({
          offer: "Add a cost row",
          words: "cost|price|pricing|budget|fee",
          said: "I added a cost row at the bottom of the table.",
          changes: [
            change(
              page,
              block,
              {
                ...block,
                rows: [
                  ...block.rows,
                  ["Cost", "$0", "$6,000 + $500/mo", "$12,000 + $800/mo"],
                ],
              },
              {
                before: "",
                after: [
                  "Cost",
                  "$0",
                  "$6,000 + $500/mo",
                  "$12,000 + $800/mo",
                ].join("\n"),
              },
            ),
          ],
        });
      if (block.kind === "list" && block.items.length > 3 + 1)
        answers.push({
          offer: "Cut to three points",
          words: "three|\\b3\\b.*point|too much text|too wordy",
          said: "I cut it to three points and removed the introduction.",
          changes: [
            change(
              page,
              block,
              {
                ...block,
                look: "columns",
                items: [
                  {
                    head: "Order in a minute",
                    body: "Usual items and last quantities are ready, even on a phone.",
                  },
                  {
                    head: "No more typing",
                    body: "Codes and prices are checked and entered every 10 minutes.",
                  },
                  {
                    head: "Fax still works",
                    body: "Faxes are read automatically and checked on screen.",
                  },
                ],
              },
              "Five points become three",
              "intro",
            ),
          ],
        });
      if (block.kind === "chart") {
        const isLine = block.look === "line";
        answers.push({
          offer: isLine ? "Use a bar chart" : "Use a line chart",
          words: isLine
            ? "\\bbars?\\b|column chart"
            : "\\bline (chart|graph)|as a line",
          said: isLine
            ? "It’s a bar chart now. The numbers are the same."
            : "It’s a line chart now. The numbers are the same.",
          changes: [
            change(
              page,
              block,
              { ...block, look: isLine ? "bars" : "line" },
              isLine
                ? "Line chart becomes a bar chart"
                : "Bar chart becomes a line chart",
            ),
          ],
        });
      }
    }
    const shorter = inPlace.flatMap(({ page, block }) => {
      const next = shorterOf(block);
      return next === undefined
        ? []
        : [
            change(page, block, next, {
              before: wordsOf(block),
              after: wordsOf(next),
            }),
          ];
    });
    if (shorter.length > 0)
      answers.push({
        offer: "Make it shorter",
        words: "short|brief|concise|trim|tighten",
        said: "I shortened the text and kept the meaning.",
        changes: shorter,
      });
    const [only] = inPlace;
    if (place?.block !== undefined && only !== undefined)
      answers.push({
        offer: "Remove this",
        words: "remove|delete|drop this|take .* out",
        said: "I took this part out.",
        changes: [
          change(only.page, only.block, undefined, {
            before: wordsOf(only.block),
            after: "",
          }),
        ],
      });
    return answers;
  };

  const outlineFor = (direction: Work["direction"]): readonly OutlineItem[] => {
    const lines: Readonly<Record<string, string>> = {
      cover: "Client, date, and the main message",
      situation: "Orders, hours, and errors",
      solution: "Order page, automatic entry, fax reading",
      compare: "Three options side by side",
      effect: "Entry time from April to September",
      schedule: "A four-month plan",
    };
    return proposal
      .filter(
        ({ id }) =>
          direction["length"] === "full" ||
          !["situation", "compare"].includes(id),
      )
      .map(({ id, title }) => ({
        id,
        title:
          id !== "schedule"
            ? title
            : direction["goal"] === "trial"
              ? "Start with five customers for two weeks"
              : direction["goal"] === "weigh"
                ? "Everything you need to decide, by the end of January"
                : title,
        line: lines[id] ?? "",
      }));
  };

  const pageFor = ({ id, title }: OutlineItem, reader: string): Sheet => {
    const page = proposal.find((each) => each.id === id);
    if (page === undefined)
      return {
        id,
        title,
        blocks: [{ id: "text", kind: "text", text: "Write your text here" }],
      };
    const lead =
      reader === "staff"
        ? "No more morning data entry, just a quick check"
        : reader === "systems"
          ? "Orders flow straight into the system you already use"
          : "Less typing, and 135 hours back every month";
    const written = { ...page, title };
    return id === "cover"
      ? withBlock(written, "lead", { id: "lead", kind: "text", text: lead })
      : written;
  };

  const extentOf = (before: readonly Sheet[], after: readonly Sheet[]) => {
    const isSame = (a: unknown, b: unknown) =>
      JSON.stringify(a) === JSON.stringify(b);
    const changed = after.flatMap((page) => {
      const old = before.find(({ id }) => id === page.id);
      const ids = new Set(
        [...page.blocks, ...(old?.blocks ?? [])].map(({ id }) => id),
      );
      const places = [...ids].filter(
        (id) =>
          !isSame(
            page.blocks.find((block) => block.id === id),
            old?.blocks.find((block) => block.id === id),
          ),
      ).length;
      const count = places + Number(page.title !== old?.title);
      return count === 0 ? [] : [count];
    });
    return `Pages: ${changed.length}, changes: ${changed.reduce((sum, count) => sum + count, 0)}`;
  };

  // A remark nobody can hang on its place is looked for in the whole document.
  const mend = (pages: readonly Sheet[], { text, place }: Remark) => {
    const said = text.normalize("NFKC");
    const answer = [...answersTo(pages, place), ...answersTo(pages)].find(
      ({ offer, words }) => offer === text || new RegExp(words, "i").test(said),
    );
    if (answer !== undefined) return answer;
    const near = answersTo(pages, place);
    const offers = (near.length > 0 ? near : answersTo(pages)).map(
      ({ offer }) => offer,
    );
    return {
      said:
        offers.length > 0
          ? "Here’s what I can change right away:"
          : "You can click any text and edit it yourself.",
      offers,
      changes: [],
    };
  };

  const offersFor = (pages: readonly Sheet[], place?: Place) =>
    answersTo(pages, place).map(({ offer }) => offer);

  // A document that is there already, with a proposal still to be decided.
  const opened = (): Work => {
    const outline = outlineFor(emptyWork.direction);
    const pages = outline.map((item) => pageFor(item, "board"));
    const wish = offersFor(pages).at(0) ?? "";
    const { said, changes } = mend(pages, { text: wish });
    return {
      ...emptyWork,
      stage: "done",
      outline,
      pages,
      entries: [
        {
          id: "finished",
          kind: "agent",
          text: "It’s ready. Click anything you’d like to change and tell me how.",
        },
        { id: "wish", kind: "user", text: wish },
        { id: "said", kind: "agent", text: said },
        {
          id: "changes",
          kind: "changes",
          remark: wish,
          changes,
          state: "open",
        },
      ],
      versions: [
        {
          id: "first",
          name: "First version",
          at: Date.now(),
          byAgent: true,
          extent: `${pages.length} pages`,
          pages,
        },
      ],
    };
  };

  return {
    nameOf,
    outlineFor,
    pageFor,
    extentOf,
    mend,
    offersFor,
    opened,
  };
}

function useStudio(isOpened: boolean) {
  const agent = useAgent();
  const [work, setWork] = useState(() =>
    isOpened ? agent.opened() : emptyWork,
  );
  const now = useRef(work);
  const running = useRef<AbortController>(undefined);
  useEffect(() => () => running.current?.abort(), []);

  const update = (next: Partial<Work>) => {
    now.current = { ...now.current, ...next };
    setWork(now.current);
  };
  const say = (...entries: readonly DistributedOmit<Entry, "id">[]) =>
    update({
      entries: [
        ...now.current.entries,
        ...entries.map((entry) => ({ ...entry, id: crypto.randomUUID() })),
      ],
    });
  const keep = (name: string, byAgent: boolean) => {
    const { versions, pages } = now.current;
    const [last] = versions;
    const version = {
      id: crypto.randomUUID(),
      name,
      at: Date.now(),
      byAgent,
      extent:
        last === undefined
          ? `${pages.length} pages`
          : agent.extentOf(last.pages, pages),
      pages,
    };
    update({ versions: [version, ...versions], shown: undefined });
  };

  const answerWaiting = async (signal: AbortSignal) => {
    for (
      let remark = now.current.waiting[0];
      remark !== undefined;
      remark = now.current.waiting[0]
    ) {
      await wait(900, signal);
      const answer = agent.mend(proposedOf(now.current), remark);
      update({ waiting: now.current.waiting.slice(1) });
      say({
        kind: "agent",
        text: answer.said,
        ...("offers" in answer && { offers: answer.offers }),
      });
      if (answer.changes.length > 0)
        say({
          kind: "changes",
          remark: remark.text,
          changes: answer.changes,
          state: "open",
        });
    }
  };

  const tasks: Readonly<Record<Task, (signal: AbortSignal) => Promise<void>>> =
    {
      read: async (signal) => {
        await wait(800, signal);
        say({
          kind: "agent",
          text: "I’ll build the proposal from your meeting notes with Larkfield Foods. Three quick questions first.",
        });
        update({ asked: true });
      },
      plan: async (signal) => {
        await wait(900, signal);
        update({
          stage: "outline",
          outline: agent.outlineFor(now.current.direction),
        });
        say({
          kind: "agent",
          text: "Does this flow work for you? You can change the order and the headings.",
        });
      },
      make: async (signal) => {
        const { outline, direction } = now.current;
        for (const item of outline) {
          if (now.current.pages.some(({ id }) => id === item.id)) continue;
          update({ drawing: item.id });
          await wait(1100, signal);
          const page = agent.pageFor(item, direction["reader"] ?? "");
          update({ pages: [...now.current.pages, page], drawing: undefined });
          if (page.blocks[0]?.id === "text")
            say({
              kind: "agent",
              text: `“${item.title}” only has a heading so far. You can type the text right on the page.`,
            });
          await answerWaiting(signal);
          await wait(250, signal);
        }
        update({ stage: "done" });
        keep("First version", true);
        say({
          kind: "agent",
          text: "It’s ready. Click anything you’d like to change and tell me how.",
        });
      },
      mend: answerWaiting,
    };

  const run = async (task: Task) => {
    running.current?.abort();
    const own = new AbortController();
    running.current = own;
    update({ busy: task, unfinished: undefined });
    try {
      await tasks[task](own.signal);
      update({ busy: undefined });
    } catch (error) {
      if (!own.signal.aborted) throw error;
    }
  };

  const settle = (id: string, isTaken: boolean) => {
    const entry = now.current.entries.find((each) => each.id === id);
    if (entry?.kind !== "changes" || entry.state !== "open") return;
    update({
      entries: now.current.entries.map((each) =>
        each === entry ? { ...entry, state: isTaken ? "taken" : "left" } : each,
      ),
      ...(isTaken && {
        pages: entry.changes.reduce(
          (pages, change) => change.apply(pages),
          now.current.pages,
        ),
      }),
    });
    if (isTaken && now.current.stage === "done") keep(entry.remark, true);
  };

  return {
    work,
    proposed:
      work.versions.find(({ id }) => id === work.shown)?.pages ??
      proposedOf(work),
    isOld: work.shown !== undefined && work.shown !== work.versions[0]?.id,
    nameOf: agent.nameOf,
    offersFor: agent.offersFor,
    begin: (text: string, kind: Kind) => {
      update({ ...emptyWork, stage: "direction", kind });
      say({ kind: "user", text });
      void run("read");
    },
    choose: (question: string, value: string) =>
      update({ direction: { ...now.current.direction, [question]: value } }),
    toOutline: (answers: readonly string[]) => {
      say({ kind: "user", text: answers.join("\n") });
      void run("plan");
    },
    setOutline: (outline: readonly OutlineItem[]) => update({ outline }),
    make: () => {
      say({ kind: "user", text: "Create pages" });
      update({ stage: "making" });
      void run("make");
    },
    tell: (text: string, place?: Place) => {
      const { stage, busy, waiting } = now.current;
      say({
        kind: "user",
        text,
        place: place && agent.nameOf(proposedOf(now.current), place),
      });
      if (stage === "direction" || stage === "outline") {
        say({
          kind: "agent",
          text:
            stage === "direction"
              ? "Please answer the three questions first. We can fine-tune once the pages are ready."
              : "You can edit the outline right in the list. We’ll work on the wording once the pages are ready.",
        });
        return;
      }
      update({ waiting: [...waiting, { text, place }], shown: undefined });
      if (busy === undefined) void run(stage === "making" ? "make" : "mend");
    },
    stop: () => {
      const { busy, stage } = now.current;
      running.current?.abort();
      update({
        busy: undefined,
        drawing: undefined,
        waiting: [],
        unfinished: busy === "mend" && stage === "done" ? undefined : busy,
      });
      say({ kind: "stopped" });
    },
    goOn: () => {
      if (work.unfinished !== undefined) void run(work.unfinished);
    },
    settle,
    // An open change at that place is taken with it, for its words are what was changed.
    write: (place: Place, field: string, text: string) => {
      for (const entry of now.current.entries)
        if (
          entry.kind === "changes" &&
          entry.changes.some(
            ({ page, blocks }) =>
              page === place.page && blocks.includes(place.block ?? ""),
          )
        )
          settle(entry.id, true);
      update({
        pages: replaced(now.current.pages, place.page, (page) =>
          withText(page, place.block ?? "", field, text),
        ),
      });
      if (now.current.stage === "done") keep("Edited by hand", false);
    },
    showKind: (kind: Kind) => update({ kind }),
    show: (shown: string | undefined) => update({ shown }),
    returnTo: (id: string) => {
      const version = now.current.versions.find((each) => each.id === id);
      if (version === undefined) return;
      update({
        pages: version.pages,
        entries: now.current.entries.map((entry) =>
          entry.kind === "changes" && entry.state === "open"
            ? { ...entry, state: "left" }
            : entry,
        ),
      });
      keep(`Restored “${version.name}”`, false);
    },
    restart: () => {
      running.current?.abort();
      update({ ...emptyWork, busy: undefined, unfinished: undefined });
    },
  };
}

type DistributedOmit<Type, Key extends PropertyKey> = Type extends unknown
  ? Omit<Type, Key>
  : never;

type Studio = ReturnType<typeof useStudio>;

export const ink = {
  ground: "#ffffff",
  panel: "#f7f5ef",
  strong: "#2a241d",
  text: "#413b33",
  quiet: "#696259",
  line: "#e3dfd6",
  bar: "#d2cdc3",
  gold: "#f3d07d",
  tint: "#f6e6c0",
  deep: "#3e2c18",
} as const;

export const pageWidth = 640;

const u = (pixels: number) => `calc(${(pixels / pageWidth) * 100} * 1cqw)`;

export const sizes = {
  label: 12,
  note: 13,
  body: 14,
  title: 20,
  figure: 28,
  cover: 32,
} as const;

const letters = (size: keyof typeof sizes, bold = false) =>
  ({
    fontSize: u(sizes[size]),
    lineHeight: 1.5,
    fontWeight: bold ? 700 : 400,
  }) as const;

export const cornersOf = (kind: Kind) =>
  ({
    "--page-corner": kind === "pdf" ? "squircle" : "round",
    "--page-extent": { pdf: "var(--squircle-extent)", pptx: 1, docx: 0 }[kind],
    "--page-offset": kind === "pdf" ? "var(--squircle-offset)" : 1,
  }) as CSSProperties;

const radius = (token: string, inside = 0) =>
  `calc(clamp(0px, var(${token}) * var(--page-extent) - ${inside}px * var(--page-offset), var(${token}) * 99) * tan(atan2(100cqw, ${pageWidth}px)))`;

const corner = (token: string, inside = 0) =>
  ({
    borderRadius: radius(token, inside),
    cornerShape: "var(--page-corner)",
  }) as CSSProperties;

interface Writing {
  readonly page: string;
  readonly block: string;
  readonly field: string;
  readonly label: string;
  readonly onSave: (text: string) => void;
  readonly onLeave: () => void;
}

interface ContentProps {
  readonly page: Sheet;
  readonly kind: Kind;
  readonly writing?: Writing | undefined;
  // What lies over a block, such as the button to say something about it.
  readonly over?: (block: string) => ReactNode;
}

export function PageContent({ page, kind, writing, over }: ContentProps) {
  const words = (block: string, field: string, text: string) =>
    writing?.page === page.id &&
    writing.block === block &&
    writing.field === field ? (
      <InlineEdit
        label={writing.label}
        initial={text}
        selectAll
        onSave={(next) =>
          next.trim() === "" || next === text
            ? writing.onLeave()
            : writing.onSave(next.trim())
        }
        onCancel={writing.onLeave}
        style={{
          zIndex: 2,
          borderRadius: "var(--radius-tag)",
          boxShadow: "0 0 0 4px var(--color-accent-fill)",
        }}
      />
    ) : (
      <span data-field={field}>{text}</span>
    );
  // The ring of a remark is parallel to the block it lies around.
  const ringAround = (block: Block | undefined) =>
    ({
      position: "relative",
      minWidth: 0,
      "--ring-radius":
        block === undefined || block.kind === "text"
          ? radius("--radius-tag")
          : radius("--radius-inside", -ringGap),
    }) as CSSProperties;
  const title = (size: "title" | "cover") => (
    <div data-block="title" style={ringAround(undefined)}>
      <strong
        style={{
          ...letters(size, true),
          display: "grid",
          color: size === "cover" ? undefined : ink.strong,
          lineHeight: 1.35,
          textWrap: "balance",
        }}
      >
        {words("title", "title", page.title)}
      </strong>
      {over?.("title")}
    </div>
  );
  const drawn = (block: Block) => (
    <div key={block.id} data-block={block.id} style={ringAround(block)}>
      <BlockContent
        block={block}
        kind={kind}
        words={(field, text) => words(block.id, field, text)}
      />
      {over?.(block.id)}
    </div>
  );
  if (page.id === "cover") {
    const [lead, ...facts] = page.blocks;
    return (
      <div
        style={{
          display: "grid",
          gridTemplateRows: "minmax(0, 1fr) auto",
          flex: 1,
          minHeight: u(360),
          padding: u(8),
        }}
      >
        <div
          style={{
            ...corner("--radius-inside"),
            display: "grid",
            alignContent: "end",
            gap: u(8),
            padding: `${u(28)} ${u(24)}`,
            background: ink.deep,
            color: ink.ground,
          }}
        >
          {title("cover")}
          {lead && drawn(lead)}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            alignItems: "center",
            gap: u(16),
            minHeight: u(88),
            padding: `${u(16)} ${u(24)}`,
          }}
        >
          {facts.map(drawn)}
        </div>
      </div>
    );
  }
  const [chart, ...beside] = page.blocks;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: u(16),
        flex: 1,
        padding: `${u(28)} ${u(32)}`,
      }}
    >
      {title("title")}
      {chart?.kind === "chart" && beside.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
            alignItems: "start",
            gap: u(16),
          }}
        >
          {drawn(chart)}
          <div style={{ display: "grid", gap: u(16) }}>{beside.map(drawn)}</div>
        </div>
      ) : (
        page.blocks.map(drawn)
      )}
    </div>
  );
}

const ringGap = 7;

const panelOnPage = {
  ...corner("--radius-inside"),
  padding: u(16),
  background: ink.panel,
} as const;

interface BlockContentProps {
  readonly block: Block;
  readonly kind: Kind;
  readonly words: (field: string, text: string) => ReactNode;
}

function BlockContent({ block, kind, words }: BlockContentProps) {
  switch (block.kind) {
    case "text":
      return (
        <div style={{ ...letters("body"), display: "grid" }}>
          {words("text", block.text)}
        </div>
      );
    case "figures":
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${block.items.length}, minmax(0, 1fr))`,
            gap: u(12),
          }}
        >
          {block.items.map(({ value, unit, label }, index) => (
            <div key={index} style={panelOnPage}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: u(5),
                  color: ink.strong,
                  whiteSpace: "nowrap",
                }}
              >
                <strong style={{ ...letters("figure", true), lineHeight: 1.3 }}>
                  {words(`items.${index}.value`, value)}
                </strong>
                <span style={letters("note", true)}>
                  {words(`items.${index}.unit`, unit)}
                </span>
              </div>
              <div style={{ ...letters("label"), color: ink.quiet }}>
                {words(`items.${index}.label`, label)}
              </div>
            </div>
          ))}
        </div>
      );
    case "list":
      return block.look === "points" ? (
        <ol
          style={{
            ...panelOnPage,
            display: "grid",
            margin: 0,
            paddingBlock: u(6),
            listStyle: "none",
          }}
        >
          {block.items.map(({ head }, index) => (
            <li
              key={index}
              style={{
                ...letters("body"),
                display: "flex",
                alignItems: "center",
                gap: u(12),
                minHeight: u(32),
                borderBlockStart:
                  index === 0 ? undefined : `1px solid ${ink.line}`,
              }}
            >
              <span
                style={{
                  ...letters("label", true),
                  ...corner("--radius-tag"),
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                  width: u(20),
                  height: u(20),
                  background: kind === "docx" ? undefined : ink.tint,
                  color: ink.strong,
                }}
              >
                {index + 1}
              </span>
              {words(`items.${index}.head`, head)}
            </li>
          ))}
        </ol>
      ) : (
        <ol
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${block.items.length}, minmax(0, 1fr))`,
            gap: u(12),
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {block.items.map(({ mark, head, body }, index) => (
            <li
              key={index}
              style={{
                display: "grid",
                gridTemplateRows: "auto minmax(0, 1fr)",
                gap: u(12),
              }}
            >
              {mark !== undefined && (
                <span
                  style={{
                    ...letters("label", true),
                    display: "flex",
                    alignItems: "center",
                    gap: u(8),
                    color: ink.strong,
                  }}
                >
                  {kind !== "docx" && (
                    <span
                      style={{
                        flex: "none",
                        width: u(10),
                        height: u(10),
                        borderRadius: "var(--radius-full)",
                        background: ink.gold,
                      }}
                    />
                  )}
                  {words(`items.${index}.mark`, mark)}
                  {kind !== "docx" && index < block.items.length - 1 && (
                    <span
                      style={{
                        flex: 1,
                        borderBlockEnd: `1px solid ${ink.bar}`,
                      }}
                    />
                  )}
                </span>
              )}
              <div
                style={{
                  ...panelOnPage,
                  gridRow: mark === undefined ? "1 / -1" : undefined,
                  display: "grid",
                  alignContent: "start",
                  gap: u(4),
                }}
              >
                <strong style={{ ...letters("body", true), color: ink.strong }}>
                  {words(`items.${index}.head`, head)}
                </strong>
                {body !== undefined && (
                  <span style={letters("note")}>
                    {words(`items.${index}.body`, body)}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div
          style={{
            ...corner("--radius-inside"),
            padding: u(4),
            boxShadow: `inset 0 0 0 1px ${ink.line}`,
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "separate",
              borderSpacing: 0,
              tableLayout: "fixed",
            }}
          >
            <tbody>
              {block.rows.map((row, at) => (
                <tr key={at}>
                  {row.map((cell, column) => {
                    const isLast = column === row.length - 1;
                    const isFoot = at === block.rows.length - 1;
                    const round = radius("--radius-inside", 4);
                    return (
                      <td
                        key={column}
                        style={{
                          ...letters(
                            "note",
                            at === 0 || column === 0 || isLast,
                          ),
                          cornerShape: "var(--page-corner)",
                          height: u(36),
                          padding: `${u(4)} ${u(12)}`,
                          borderBlockEnd: isFoot
                            ? undefined
                            : `1px solid ${ink.line}`,
                          borderStartStartRadius:
                            isLast && at === 0 ? round : undefined,
                          borderStartEndRadius:
                            isLast && at === 0 ? round : undefined,
                          borderEndStartRadius:
                            isLast && isFoot ? round : undefined,
                          borderEndEndRadius:
                            isLast && isFoot ? round : undefined,
                          background: isLast ? ink.tint : undefined,
                          color: ink.strong,
                          verticalAlign: "middle",
                        }}
                      >
                        {words(`rows.${at}.${column}`, cell)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "chart":
      return <Chart block={block} kind={kind} words={words} />;
  }
}

function Chart({
  block,
  kind,
  words,
}: BlockContentProps & { readonly block: { readonly kind: "chart" } & Block }) {
  const { values, labels, look } = block;
  const most = Math.max(...values, 1);
  const last = values.length - 1;
  const heightOf = (value: number) => (value / most) * 132;
  const free = radius("--radius-tag");
  return (
    <div
      data-chart
      style={{
        // In Word it is a picture, which keeps every corner.
        ...(kind === "docx" && cornersOf("pdf")),
        ...panelOnPage,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: u(6) }}>
        <strong style={{ ...letters("note", true), color: ink.strong }}>
          {words("name", block.name)}
        </strong>
        <span style={{ ...letters("label"), color: ink.quiet }}>
          {words("unit", block.unit)}
        </span>
      </div>
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: `repeat(${values.length}, minmax(0, 1fr))`,
          alignItems: "end",
          height: u(160),
          borderBlockEnd: `1px solid ${ink.bar}`,
        }}
      >
        {look === "line" && (
          <svg
            viewBox={`0 0 ${values.length * 10} 132`}
            preserveAspectRatio="none"
            aria-hidden
            style={{
              position: "absolute",
              insetInline: 0,
              insetBlockEnd: 0,
              width: "100%",
              height: u(132),
              overflow: "visible",
            }}
          >
            <polyline
              points={values
                .map((value, at) => `${at * 10 + 5},${132 - heightOf(value)}`)
                .join(" ")}
              fill="none"
              stroke={ink.deep}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
        {values.map((value, at) => (
          <div
            key={at}
            style={{ position: "relative", display: "grid", gap: u(2) }}
          >
            <span
              style={{
                ...letters("label", at === last),
                color: ink.strong,
                textAlign: "center",
                marginBlockEnd: look === "line" ? u(5) : 0,
              }}
            >
              {words(`values.${at}`, String(value))}
            </span>
            <span
              style={{
                width: "62%",
                height: u(heightOf(value)),
                margin: "0 auto",
                // The bars of a chart one can edit in PowerPoint are square.
                borderRadius: kind === "pptx" ? 0 : `${free} ${free} 0 0`,
                cornerShape: "var(--page-corner)",
                background:
                  look === "line"
                    ? undefined
                    : at === last
                      ? ink.gold
                      : ink.bar,
              }}
            />
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${values.length}, minmax(0, 1fr))`,
          paddingBlockStart: u(4),
          textAlign: "center",
        }}
      >
        {labels.map((label, at) => (
          <span key={at} style={{ ...letters("label"), color: ink.quiet }}>
            {words(`labels.${at}`, label)}
          </span>
        ))}
      </div>
    </div>
  );
}

interface PaperProps {
  // One page of a slide show, or what stands on one page of a document.
  readonly children: ReactNode;
  readonly kind: Kind;
  readonly small?: boolean;
}

function Paper({ children, kind, small = false }: PaperProps) {
  const isDocument = kind === "docx";
  const height = u(pageWidth * (isDocument ? 1.414 : 0.5625));
  return (
    <div style={{ containerType: "inline-size", width: "100%" }}>
      <div
        className="ui-lined"
        style={{
          ...cornersOf(isDocument ? "pdf" : kind),
          borderRadius: `max(${radius("--radius-card")}, ${radius("--radius-inside", -8)})`,
          cornerShape: "var(--page-corner)",
          overflow: "hidden",
          background: ink.ground,
          color: ink.text,
          overflowWrap: "anywhere",
        }}
      >
        <div
          style={{
            ...cornersOf(kind),
            display: "flex",
            flexDirection: "column",
            gap: isDocument ? u(6) : undefined,
            minHeight: height,
            maxHeight: small ? height : undefined,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const gridOf = (pages: readonly Sheet[], isDocument: boolean) =>
  isDocument
    ? pages.flatMap((page, at) =>
        at % 2 === 0 ? [[page, ...pages.slice(at + 1, at + 2)]] : [],
      )
    : pages.map((page) => [page]);

interface SpotProps {
  readonly label: string;
  readonly isLit: boolean;
  readonly isWorking: boolean;
  readonly onPress: (spot: HTMLButtonElement, x: number, y: number) => void;
  readonly onWrite: (spot: HTMLButtonElement, x: number, y: number) => void;
}

function Spot({ label, isLit, isWorking, onPress, onWrite }: SpotProps) {
  const [isPointed, setIsPointed] = useState(false);
  return (
    <>
      <button
        type="button"
        className="ui-hover-fade"
        aria-label={label}
        onPointerEnter={() => setIsPointed(true)}
        onPointerLeave={() => setIsPointed(false)}
        onClick={(event) =>
          onPress(event.currentTarget, event.clientX, event.clientY)
        }
        onDoubleClick={(event) =>
          onWrite(event.currentTarget, event.clientX, event.clientY)
        }
        style={{
          position: "absolute",
          inset: u(-ringGap),
          zIndex: 1,
          padding: 0,
          border: 0,
          borderRadius: "var(--ring-radius)",
          cornerShape: "var(--page-corner)",
          background: "none",
          boxShadow: isLit
            ? `inset 0 0 0 2px ${ink.gold}`
            : `inset 0 0 0 1.5px ${isPointed ? ink.bar : "transparent"}`,
          cursor: "pointer",
        }}
      />
      {isWorking && (
        <span
          style={{
            position: "absolute",
            insetBlockStart: u(-ringGap),
            insetInlineEnd: u(-ringGap),
            zIndex: 2,
            display: "grid",
            placeItems: "center",
            width: 28,
            height: 28,
            borderRadius: "var(--radius-button-compact)",
            background: "var(--color-accent-fill)",
            color: "var(--color-on-accent-fill)",
            translate: "30% -30%",
          }}
        >
          <Spinner size={16} />
        </span>
      )}
    </>
  );
}

function fieldAt(spot: HTMLElement, x: number, y: number): string | undefined {
  const fields = [
    ...(spot.parentElement?.querySelectorAll<HTMLElement>("[data-field]") ??
      []),
  ];
  const isByKey = x === 0 && y === 0;
  const distance = (field: HTMLElement) => {
    const box = field.getBoundingClientRect();
    return Math.hypot(
      Math.max(box.left - x, 0, x - box.right),
      Math.max(box.top - y, 0, y - box.bottom),
    );
  };
  const nearest = isByKey
    ? fields[0]
    : fields.toSorted((a, b) => distance(a) - distance(b))[0];
  return nearest?.dataset["field"];
}

interface DeskProps {
  readonly studio: Studio;
  readonly pages: readonly Sheet[];
  readonly lit: readonly Place[];
  readonly isLocked: boolean;
  // A page to bring into view, anew with every object.
  readonly wanted: { readonly page: string } | undefined;
  readonly onTell: (text: string, place: Place) => void;
}

function Desk({ studio, pages, lit, isLocked, wanted, onTell }: DeskProps) {
  const { work, nameOf } = studio;
  const isDocument = work.kind === "docx";
  const view = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isAsking, setIsAsking] = useState(false);
  const [spot, setSpot] = useState<{
    readonly place: Place;
    readonly anchor: HTMLElement;
    readonly field: string | undefined;
  }>();
  const [writing, setWriting] = useState<{
    readonly page: string;
    readonly block: string;
    readonly field: string;
  }>();
  const drawing = work.outline.find(({ id }) => id === work.drawing);
  const sheets = gridOf(
    drawing === undefined ? pages : [...pages, { ...drawing, blocks: [] }],
    isDocument,
  );

  const goTo = (at: number) => {
    const box = view.current;
    const sheet = box?.querySelectorAll("[data-sheet]")[at];
    if (!box || !sheet) return;
    box.scrollTo({
      top:
        box.scrollTop +
        sheet.getBoundingClientRect().top -
        box.getBoundingClientRect().top -
        12,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  const goToPage = (page: string) =>
    goTo(sheets.findIndex((sheet) => sheet.some(({ id }) => id === page)));
  const latestGo = useRef(goToPage);
  useEffect(() => {
    latestGo.current = goToPage;
  });
  useEffect(() => {
    if (wanted !== undefined) latestGo.current(wanted.page);
  }, [wanted]);
  useEffect(() => {
    if (work.drawing !== undefined) latestGo.current(work.drawing);
  }, [work.drawing]);

  const look = () => {
    const box = view.current;
    if (box === null) return;
    const { top } = box.getBoundingClientRect();
    const all = [...box.querySelectorAll("[data-sheet]")];
    const isAtEnd =
      box.scrollTop > 0 &&
      box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
    // The first of which half can be seen.
    const at = isAtEnd
      ? -1
      : all.findIndex((sheet) => {
          const { bottom, height } = sheet.getBoundingClientRect();
          return bottom - top > Math.min(height, box.clientHeight) / 2;
        });
    setCurrent(at < 0 ? all.length - 1 : at);
  };

  const write = (place: Place, field: string | undefined) => {
    setIsAsking(false);
    if (place.block !== undefined && field !== undefined)
      setWriting({ page: place.page, block: place.block, field });
  };
  const tell = (text: string) => {
    if (spot !== undefined) onTell(text, spot.place);
    setIsAsking(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minHeight: 0,
      }}
    >
      <ol
        aria-label="Pages"
        style={{
          display: "flex",
          flex: "none",
          justifyContent: "center",
          gap: "var(--space-4)",
          margin: 0,
          padding: "var(--space-2) var(--space-8) var(--space-4)",
          listStyle: "none",
        }}
      >
        {sheets.map((sheet, at) => (
          <li
            key={sheet[0]?.id}
            style={{
              position: "relative",
              flex: `0 1 ${isDocument ? 34 : 64}px`,
              minWidth: 0,
            }}
          >
            <div inert>
              <Paper kind={work.kind} small>
                {sheet.map((page) => (
                  <PageContent key={page.id} page={page} kind={work.kind} />
                ))}
              </Paper>
            </div>
            <button
              type="button"
              className="ui-hover-fade"
              aria-label={`Go to page ${at + 1}`}
              aria-current={at === current || undefined}
              onClick={() => goTo(at)}
              style={{
                position: "absolute",
                inset: -3,
                padding: 0,
                border: 0,
                borderRadius: "var(--radius-tag)",
                background: "none",
                boxShadow:
                  at === current
                    ? "inset 0 0 0 2px var(--color-accent-fill)"
                    : undefined,
                cursor: "pointer",
              }}
            />
          </li>
        ))}
      </ol>
      <ScrollArea
        viewportRef={view}
        viewportProps={{ onScroll: look, style: { marginInlineEnd: 0 } }}
        style={{ flex: 1 }}
      >
        <div
          style={{
            display: "grid",
            gap: "var(--space-8)",
            justifyItems: "center",
            padding: "var(--space-4) var(--space-8) var(--space-16)",
          }}
        >
          {sheets.map((sheet, at) => {
            const [first] = sheet;
            const isMade = first?.blocks.length !== 0;
            return (
              <section
                key={first?.id}
                data-sheet
                aria-label={`Page ${at + 1}`}
                style={{ width: "100%", maxWidth: isDocument ? 480 : 760 }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: 32,
                    color: "var(--color-text-3)",
                    fontSize: "var(--text-label)",
                  }}
                >
                  <span className="ui-tabular">{at + 1}</span>
                  {!isDocument && !isLocked && isMade && first && (
                    <IconButton
                      label={`Comment on page ${at + 1}`}
                      size="compact"
                      tone="plain"
                      tooltipAlign="end"
                      onClick={(event) => {
                        setSpot({
                          place: { page: first.id },
                          anchor: event.currentTarget,
                          field: undefined,
                        });
                        setIsAsking(true);
                      }}
                    >
                      <Icon icon={MessageSquarePlus} />
                    </IconButton>
                  )}
                </div>
                <Paper kind={work.kind}>
                  {sheet.map((page) => (
                    <ContentTransition
                      key={page.id}
                      value={page.blocks.length === 0 ? "drawing" : "made"}
                      style={{ display: "grid", flex: isDocument ? "none" : 1 }}
                    >
                      {page.blocks.length === 0 && drawing?.id === page.id ? (
                        <div
                          style={{
                            display: "grid",
                            alignContent: "start",
                            gap: u(16),
                            minHeight: u(360),
                            padding: `${u(28)} ${u(32)}`,
                          }}
                        >
                          <strong
                            style={{
                              ...letters("title", true),
                              color: ink.strong,
                            }}
                          >
                            {page.title}
                          </strong>
                          <span style={letters("body")}>
                            <ShimmerText>
                              {`Creating page ${pages.length + 1}`}
                            </ShimmerText>
                          </span>
                          <SkeletonGroup>
                            <SkeletonShape shape="text" count={3} />
                          </SkeletonGroup>
                        </div>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            minHeight: isDocument ? undefined : u(360),
                          }}
                        >
                          <PageContent
                            page={page}
                            kind={work.kind}
                            writing={
                              writing && {
                                ...writing,
                                label: "Text",
                                onSave: (text) => {
                                  setWriting(undefined);
                                  studio.write(writing, writing.field, text);
                                },
                                onLeave: () => setWriting(undefined),
                              }
                            }
                            over={(block) => {
                              const place = { page: page.id, block };
                              const isHere = (each: Place | undefined) =>
                                each?.page === page.id && each.block === block;
                              if (isHere(writing)) return null;
                              const isLit =
                                lit.some(isHere) ||
                                (isAsking && isHere(spot?.place));
                              if (isLocked && !isLit) return null;
                              return (
                                <Spot
                                  label={nameOf(pages, place)}
                                  isLit={isLit}
                                  isWorking={work.waiting.some((remark) =>
                                    isHere(remark.place),
                                  )}
                                  onPress={(anchor, x, y) => {
                                    if (isLocked) return;
                                    setSpot({
                                      place,
                                      anchor,
                                      field: fieldAt(anchor, x, y),
                                    });
                                    setIsAsking(true);
                                  }}
                                  onWrite={(anchor, x, y) => {
                                    if (!isLocked)
                                      write(place, fieldAt(anchor, x, y));
                                  }}
                                />
                              );
                            }}
                          />
                        </div>
                      )}
                    </ContentTransition>
                  ))}
                </Paper>
              </section>
            );
          })}
        </div>
      </ScrollArea>
      <Popover open={isAsking && !isLocked} onOpenChange={setIsAsking}>
        {spot !== undefined && (
          <PopoverContent
            padded
            anchor={spot.anchor}
            align="start"
            finalFocus={writing === undefined}
          >
            <PopoverTitle>{nameOf(pages, spot.place)}</PopoverTitle>
            <Composer
              label="What to change"
              placeholder="What should change?"
              maxRows={4}
              onSend={tell}
            />
            <SuggestionList label="Suggested changes" onSend={tell}>
              {studio.offersFor(pages, spot.place).map((offer) => (
                <Suggestion key={offer}>{offer}</Suggestion>
              ))}
            </SuggestionList>
            {spot.field !== undefined && (
              <Button
                tone="secondary"
                leading={<Icon icon={Pencil} />}
                onClick={() => write(spot.place, spot.field)}
              >
                Edit the text
              </Button>
            )}
          </PopoverContent>
        )}
      </Popover>
    </div>
  );
}

interface TalkProps {
  readonly studio: Studio;
  readonly onShowPage: (page: string) => void;
}

function Talk({ studio, onShowPage }: TalkProps) {
  const { work, settle, tell } = studio;
  const { entries, busy, unfinished, stage } = work;
  const isOpen = openChanges(entries).length > 0;
  const said = {
    read: "Reading your request",
    plan: "Planning the outline",
    make: work.waiting.length > 0 ? "Making the change" : "Creating pages",
    mend: "Making the change",
  } as const;

  const show = (entry: Entry) => {
    switch (entry.kind) {
      case "user":
        return (
          <Message from="user">
            <MessageContent>
              {entry.place !== undefined && (
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-2)",
                    color: "var(--color-text-2)",
                    fontSize: "var(--text-note)",
                  }}
                >
                  <Icon icon={MapPin} size={14} />
                  {entry.place}
                </span>
              )}
              {entry.text}
            </MessageContent>
          </Message>
        );
      case "agent":
        return (
          <Message from="agent">
            <MessageContent>{entry.text}</MessageContent>
            {entry.offers !== undefined && entry.offers.length > 0 && (
              <SuggestionList
                label="Suggested changes"
                disabled={busy !== undefined}
                onSend={(text) => tell(text)}
              >
                {entry.offers.map((offer) => (
                  <Suggestion key={offer}>{offer}</Suggestion>
                ))}
              </SuggestionList>
            )}
          </Message>
        );
      case "stopped":
        return <Marker>Stopped</Marker>;
      case "changes": {
        if (entry.state !== "open")
          return entry.state === "taken" ? (
            <Marker icon={Check}>Change accepted</Marker>
          ) : (
            <Marker icon={Undo2}>Kept as it was</Marker>
          );
        const [only, ...others] = entry.changes;
        if (only === undefined || others.length > 0)
          return (
            <ChangeSummary
              title={`${entry.changes.length} changes`}
              places={entry.changes}
              onPlace={(id) => {
                const page = entry.changes.find((each) => each.id === id)?.page;
                if (page !== undefined) onShowPage(page);
              }}
              onTakeAll={() => settle(entry.id, true)}
              onLeaveAll={() => settle(entry.id, false)}
              leaveAllLabel="Keep all as is"
            />
          );
        return (
          <ProposedChange
            before=""
            after=""
            reason={only.label}
            onTake={() => settle(entry.id, true)}
            onLeave={() => settle(entry.id, false)}
          >
            {typeof only.words === "string" ? (
              only.words
            ) : (
              <span style={{ whiteSpace: "pre-line" }}>
                <ChangedText {...only.words} />
              </span>
            )}
          </ProposedChange>
        );
      }
    }
  };

  return (
    <ChatThread
      style={{ height: "100%" }}
      streaming={busy !== undefined}
      footer={
        <>
          {unfinished !== undefined && (
            <Button tone="primary" onClick={studio.goOn}>
              {unfinished === "make" ? "Keep going" : "Try again"}
            </Button>
          )}
          {stage === "done" && busy === undefined && !isOpen && (
            <SuggestionList
              label="Suggested changes"
              onSend={(text) => tell(text)}
            >
              {studio
                .offersFor(work.pages)
                .slice(-2)
                .map((offer) => (
                  <Suggestion key={offer}>{offer}</Suggestion>
                ))}
            </SuggestionList>
          )}
          <Composer
            label="Changes to the whole document"
            placeholder="Ask for a change"
            maxRows={5}
            working={busy !== undefined}
            onStop={studio.stop}
            onSend={(text) => tell(text)}
            {...((stage === "making" || stage === "done") && {
              onQueue: (text: string) => tell(text),
            })}
          />
        </>
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {show(entry)}
        </ChatThreadItem>
      ))}
      {busy !== undefined && (
        <ChatThreadItem key="busy" message="busy">
          <Marker working>{said[busy]}</Marker>
        </ChatThreadItem>
      )}
    </ChatThread>
  );
}

const panel = {
  display: "grid",
  gap: "var(--space-10)",
  maxWidth: 640,
  margin: "0 auto",
  padding: "var(--space-10) var(--space-10) var(--space-12)",
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

const atEnd = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",
  gap: "var(--group-gap)",
} as const;

function Direction({ studio }: { readonly studio: Studio }) {
  const { work, choose } = studio;
  const questions = [
    {
      id: "reader",
      question: "Who will read it?",
      options: [
        { value: "board", label: "Leadership", note: "Results and cost first" },
        { value: "staff", label: "Order desk", note: "Daily work first" },
        { value: "systems", label: "IT team", note: "Integration first" },
      ],
    },
    {
      id: "goal",
      question: "What should they do next?",
      options: [
        {
          value: "decide",
          label: "Say yes",
          note: "Ask for a decision in January",
        },
        {
          value: "trial",
          label: "Try it out",
          note: "Suggest a pilot with 5 customers",
        },
        {
          value: "weigh",
          label: "Compare options",
          note: "Give them the facts",
        },
      ],
    },
    {
      id: "length",
      question: "How long should it be?",
      options: [
        { value: "full", label: "6 pages", note: "Includes a comparison" },
        { value: "short", label: "4 pages", note: "Just the plan and results" },
      ],
    },
  ];
  return (
    <ContentTransition
      value={work.asked}
      loading={!work.asked}
      skeleton={
        <div style={panel}>
          <SkeletonGroup>
            <SkeletonShape shape="card" count={2} />
          </SkeletonGroup>
          <SkeletonGroup>
            <SkeletonShape shape="card" count={2} />
          </SkeletonGroup>
        </div>
      }
      style={{ height: "100%" }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={panel}>
          <h2 style={heading}>Set the direction</h2>
          {questions.map(({ id, question, options }) => (
            <section
              key={id}
              style={{ display: "grid", gap: "var(--space-4)" }}
            >
              <strong id={`question-${id}`}>{question}</strong>
              <RadioGroup
                aria-labelledby={`question-${id}`}
                value={work.direction[id] ?? ""}
                onValueChange={(value) => choose(id, value)}
              >
                {options.map(({ value, label, note }) => (
                  <RadioTile key={value} value={value} note={note}>
                    {label}
                  </RadioTile>
                ))}
              </RadioGroup>
            </section>
          ))}
          <div style={atEnd}>
            <Button
              tone="primary"
              disabled={work.busy !== undefined}
              onClick={() =>
                studio.toOutline(
                  questions.map(
                    ({ id, options }) =>
                      options.find(({ value }) => value === work.direction[id])
                        ?.label ?? "",
                  ),
                )
              }
            >
              Continue to outline
            </Button>
          </div>
        </div>
      </ScrollArea>
    </ContentTransition>
  );
}

const rowGap = 8;

const settlingMs = 180;

interface Drag {
  readonly from: number;
  readonly to: number;
  readonly y: number;
  readonly heights: readonly number[];
  readonly isSettling: boolean;
}

const wayOf = (from: number, to: number, heights: readonly number[]) => {
  const passed = heights.slice(
    Math.min(from, to + 1),
    Math.max(from + 1, to + 1),
  );
  const between = to > from ? passed.slice(1) : heights.slice(to, from);
  const way = between.reduce((sum, height) => sum + height + rowGap, 0);
  return to > from ? way : -way;
};

function placeOver(from: number, y: number, heights: readonly number[]) {
  const middle = (at: number) =>
    wayOf(from, at, heights) + (at > from ? -1 : 1) * ((heights[at] ?? 0) / 2);
  let to = from;
  while (to < heights.length - 1 && y > middle(to + 1)) to += 1;
  while (to > 0 && y < middle(to - 1)) to -= 1;
  return to;
}

function Outline({ studio }: { readonly studio: Studio }) {
  const { work, setOutline } = studio;
  const items = work.outline;
  const list = useRef<HTMLOListElement>(null);
  const [drag, setDrag] = useState<Drag>();
  const [renamed, setRenamed] = useState<string>();

  const heightsNow = () =>
    [...(list.current?.children ?? [])].map(
      (row) => (row as HTMLElement).offsetHeight,
    );
  const settle = (
    from: number,
    to: number,
    heights: readonly number[],
    grip: HTMLElement,
  ) => {
    setDrag({
      from,
      to,
      heights,
      y: wayOf(from, to, heights),
      isSettling: true,
    });
    window.setTimeout(() => {
      const next = [...items];
      next.splice(to, 0, ...next.splice(from, 1));
      setOutline(next);
      setDrag(undefined);
      requestAnimationFrame(() => grip.focus());
    }, settlingMs);
  };
  const take = (from: number, event: PointerEvent<HTMLElement>) => {
    if (drag !== undefined || event.button !== 0) return;
    const heights = heightsNow();
    const grip = event.currentTarget;
    let to = from;
    followPointer(event, {
      cursor: "grabbing",
      draw: (_, y) => {
        to = placeOver(from, y, heights);
        setDrag({ from, to, y, heights, isSettling: false });
      },
      drop: () => settle(from, to, heights, grip),
    });
  };
  const moveByKey = (from: number, event: KeyboardEvent<HTMLElement>) => {
    const by = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (by === 0) return;
    event.preventDefault();
    const to = from + by;
    if (drag === undefined && to >= 0 && to < items.length)
      settle(from, to, heightsNow(), event.currentTarget);
  };
  const shiftOf = (at: number) => {
    if (drag === undefined) return 0;
    const { from, to, y, heights } = drag;
    const step = (heights[from] ?? 0) + rowGap;
    if (at === from) return y;
    if (at > from && at <= to) return -step;
    return at < from && at >= to ? step : 0;
  };
  const numberOf = (at: number) =>
    at === drag?.from ? drag.to + 1 : at + 1 + Math.sign(shiftOf(at));

  return (
    <ScrollArea style={{ height: "100%" }}>
      <div style={{ ...panel, gap: "var(--space-8)" }}>
        <h2 style={heading}>Outline</h2>
        <ol
          ref={list}
          style={{
            display: "grid",
            gap: rowGap,
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {items.map((item, at) => (
            <li
              key={item.id}
              className="ui-lined"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-4)",
                zIndex: at === drag?.from ? 1 : undefined,
                minHeight: 60,
                padding: "var(--space-4)",
                borderRadius: "var(--surface-radius-control)",
                cornerShape: "squircle",
                background: "var(--color-surface)",
                boxShadow:
                  at === drag?.from ? "var(--shadow-floating)" : undefined,
                translate: `0 ${shiftOf(at)}px`,
                transition:
                  drag === undefined || (at === drag.from && !drag.isSettling)
                    ? "none"
                    : `translate ${settlingMs}ms var(--ease-move)`,
              }}
            >
              <IconButton
                label={`Move “${item.title}”`}
                size="compact"
                tone="plain"
                tooltip={false}
                disabled={items.length === 1}
                onPointerDown={(event) => take(at, event)}
                onKeyDown={(event) => moveByKey(at, event)}
                style={{ cursor: "grab", touchAction: "none" }}
              >
                <Icon icon={GripVertical} />
              </IconButton>
              <span
                className="ui-tabular"
                style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
              >
                {numberOf(at)}
              </span>
              <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
                {renamed === item.id ? (
                  <InlineEdit
                    label="Heading"
                    placeholder="Heading"
                    initial={item.title}
                    selectAll
                    onSave={(title) => {
                      setRenamed(undefined);
                      setOutline(
                        items.map((each) =>
                          each.id === item.id && title.trim() !== ""
                            ? { ...each, title: title.trim() }
                            : each,
                        ),
                      );
                    }}
                    onCancel={() => setRenamed(undefined)}
                    style={{
                      borderRadius: "var(--radius-tag)",
                      boxShadow: "0 0 0 3px var(--color-accent-fill)",
                      color: "var(--color-text-strong)",
                      fontWeight: 700,
                    }}
                  />
                ) : (
                  <strong
                    style={{
                      color: "var(--color-text-strong)",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.title}
                  </strong>
                )}
                {item.line !== "" && (
                  <span
                    style={{
                      color: "var(--color-text-2)",
                      fontSize: "var(--text-note)",
                      lineHeight: "var(--leading-note)",
                    }}
                  >
                    {item.line}
                  </span>
                )}
              </span>
              <span style={{ display: "flex", gap: "var(--space-1)" }}>
                <IconButton
                  label={`Edit heading “${item.title}”`}
                  size="compact"
                  tone="plain"
                  tooltip={false}
                  onClick={() => setRenamed(item.id)}
                >
                  <Icon icon={Pencil} />
                </IconButton>
                <IconButton
                  label={`Delete “${item.title}”`}
                  size="compact"
                  tone="plain"
                  tooltip={false}
                  disabled={items.length === 1}
                  onClick={() =>
                    setOutline(items.filter(({ id }) => id !== item.id))
                  }
                >
                  <Icon icon={Trash2} />
                </IconButton>
              </span>
            </li>
          ))}
        </ol>
        <div style={atEnd}>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            onClick={() => {
              const id = crypto.randomUUID();
              setOutline([...items, { id, title: "New page", line: "" }]);
              setRenamed(id);
            }}
          >
            Add page
          </Button>
          <Button
            tone="primary"
            disabled={work.busy !== undefined}
            onClick={studio.make}
          >
            Create pages
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}

function Start({ studio }: { readonly studio: Studio }) {
  const isPhone = useNarrow(720);
  const [kind, setKind] = useState<Kind>("pptx");
  return (
    <ScrollArea style={{ height: "100%" }}>
      <div
        style={{
          display: "grid",
          alignContent: "center",
          gap: "var(--space-10)",
          minHeight: isPhone ? 560 : 600,
          maxWidth: 720,
          margin: "0 auto",
          padding: "var(--space-8)",
        }}
      >
        <h2
          style={{
            ...heading,
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
            textAlign: "center",
          }}
        >
          What would you like to make?
        </h2>
        <Composer
          label="The document you need"
          placeholder="Who is it for, and what should it say?"
          minRows={3}
          onSend={(text) => studio.begin(text, kind)}
          tools={
            <SegmentedControl
              label="File type"
              size="compact"
              options={[
                { value: "pptx", label: "Slides" },
                { value: "docx", label: "Document" },
                { value: "pdf", label: "PDF" },
              ]}
              value={kind}
              onValueChange={setKind}
            />
          }
        />
        <SuggestionList
          layout="grid"
          label="Ideas to start from"
          style={{
            gridTemplateColumns: isPhone
              ? "minmax(0, 1fr)"
              : "repeat(3, minmax(0, 1fr))",
          }}
        >
          <Suggestion
            icon={Presentation}
            onClick={() =>
              studio.begin(
                "Make a proposal for Larkfield Foods to move phone and fax orders online. We meet on January 14.",
                "pptx",
              )
            }
          >
            Slides for a client pitch
          </Suggestion>
          <Suggestion
            icon={FileText}
            onClick={() =>
              studio.begin(
                "Make a proposal for Larkfield Foods to move phone and fax orders online. We meet on January 14.",
                "docx",
              )
            }
          >
            A proposal to share internally
          </Suggestion>
          <Suggestion
            icon={ScrollText}
            onClick={() =>
              studio.begin(
                "Make a proposal for Larkfield Foods to move phone and fax orders online. We meet on January 14.",
                "pdf",
              )
            }
          >
            A PDF proposal to send
          </Suggestion>
        </SuggestionList>
      </div>
    </ScrollArea>
  );
}

async function download(address: string, name: string) {
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${address}: ${answer.status}`);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(await answer.blob());
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

export function Making({
  opened: isOpened = false,
}: {
  readonly opened?: boolean;
}) {
  const studio = useStudio(isOpened);
  const { work, proposed, isOld } = studio;
  const { stage, kind } = work;
  const isPhone = useNarrow(720);
  const [side, setSide] = useState<"talk" | "pages">("pages");
  const [look, setLook] = useState<"before" | "after">("after");
  const [wanted, setWanted] = useState<{ readonly page: string }>();
  const saving = useFeedback();
  const open = openChanges(work.entries);
  const latest = open.at(-1);
  const [followed, setFollowed] = useState(latest);
  if (latest !== followed) {
    setFollowed(latest);
    setLook("after");
    if (latest !== undefined) {
      const entry = work.entries.findLast((each) => each.kind === "changes");
      setWanted({ page: entry?.changes[0]?.page ?? latest.page });
    }
  }
  const firstPage = work.pages[0]?.id;
  const [wasDone, setWasDone] = useState(false);
  const isDone = stage === "done";
  if (isDone !== wasDone) {
    setWasDone(isDone);
    if (isDone && firstPage !== undefined) setWanted({ page: firstPage });
  }

  const hasChange = open.length > 0 && !isOld;
  const isBefore = hasChange && look === "before";
  const names = { pptx: "PowerPoint", docx: "Word", pdf: "PDF" } as const;

  if (stage === "start")
    return (
      <div style={{ height: "100dvh" }}>
        <Page>
          <Start studio={studio} />
        </Page>
      </div>
    );

  const talk = (
    <Talk
      studio={studio}
      onShowPage={(page) => {
        setSide("pages");
        setWanted({ page });
      }}
    />
  );
  const desk =
    stage === "direction" ? (
      <Direction studio={studio} />
    ) : stage === "outline" ? (
      <Outline studio={studio} />
    ) : (
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "var(--space-4)",
            padding: "var(--space-5) var(--space-8) var(--space-4)",
          }}
        >
          <SegmentedControl
            label="File type"
            size="compact"
            options={[
              { value: "pptx", label: "Slides" },
              { value: "docx", label: "Document" },
              { value: "pdf", label: "PDF" },
            ]}
            value={kind}
            onValueChange={studio.showKind}
          />
          {hasChange && (
            <SegmentedControl
              label="Before and after"
              size="compact"
              options={[
                { value: "before", label: "Before" },
                { value: "after", label: "After" },
              ]}
              value={look}
              onValueChange={setLook}
            />
          )}
        </div>
        <Desk
          studio={studio}
          pages={isBefore ? work.pages : proposed}
          lit={
            isOld
              ? []
              : open.flatMap(({ page, blocks }) =>
                  blocks.map((block) => ({ page, block })),
                )
          }
          isLocked={isOld || isBefore}
          wanted={wanted}
          onTell={(text, place) => studio.tell(text, place)}
        />
      </div>
    );

  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle
            title={(isDone && work.pages[0]?.title) || "New document"}
          />
          {!isDone && !isPhone && (
            <PageHeaderNav
              aria-label="Progress"
              style={{ marginInlineStart: "auto" }}
            >
              <StepTrack
                label="Progress"
                steps={[
                  { id: "direction", label: "Direction" },
                  { id: "outline", label: "Outline" },
                  { id: "making", label: "Pages" },
                ]}
                current={stage}
                style={{ width: 260 }}
              />
            </PageHeaderNav>
          )}
          <PageHeaderActions>
            <IconButton
              label="New document"
              tone="quiet"
              onClick={studio.restart}
            >
              <Icon icon={FilePlus2} />
            </IconButton>
            {isDone && (
              <>
                <Popover
                  onOpenChange={(isOpen) => {
                    if (!isOpen) studio.show(undefined);
                  }}
                >
                  <PopoverTrigger
                    render={
                      <Button
                        tone="secondary"
                        leading={<Icon icon={History} />}
                      />
                    }
                  >
                    History
                  </PopoverTrigger>
                  <PopoverContent padded align="end">
                    <PopoverTitle>Versions</PopoverTitle>
                    <VersionList
                      label="Versions"
                      versions={work.versions}
                      {...(work.shown !== undefined && { shown: work.shown })}
                      onShow={studio.show}
                      onReturn={studio.returnTo}
                      style={{ maxHeight: 420 }}
                    />
                  </PopoverContent>
                </Popover>
                <FeedbackButton
                  tone={hasChange ? "secondary" : "primary"}
                  leading={<Icon icon={Download} />}
                  feedback={saving.state}
                  onClick={() =>
                    void saving.run(() =>
                      download(
                        `documents/${"proposal-en"}.${kind}`,
                        `${work.pages[0]?.title ?? "New document"}.${kind}`,
                      ),
                    )
                  }
                >
                  {`Download ${names[kind]}`}
                </FeedbackButton>
              </>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ padding: "var(--space-4) var(--space-8) 0" }}>
              <SegmentedControl
                label="Chat and pages"
                fill
                options={[
                  { value: "talk", label: "Chat" },
                  { value: "pages", label: "Pages" },
                ]}
                value={side}
                onValueChange={setSide}
              />
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              {side === "talk" ? talk : desk}
            </div>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={288}
              minSize={240}
              maxSize={400}
              style={{ height: "100%" }}
            >
              {talk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={340} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}
