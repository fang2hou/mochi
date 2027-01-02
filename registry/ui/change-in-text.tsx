"use client";

import {
  Component,
  type ComponentProps,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type ChangeForm,
  ChangesInTextContext,
  type ChangesInText,
} from "./change-context";
import { blockOf, ChangeMark, listsAround, wordsAround } from "./change-mark";
import { still } from "./glide";
import { classes } from "./part";
import { linesOf } from "./selected-lines";
import { type SheetRow, sheetShape } from "./sheet-shape";
import { watchSize } from "./together";
import { useJoinedRef } from "./use-joined-ref";
import "./change-in-text.css";

export {
  type ChangeForm,
  type ChangeKeyActions,
  changeKeys,
} from "./change-context";

const passageMs = 240;
const fadeMs = 150;
// How far the sheet reaches over the words in hand: less to a side where other words go on in the line.
const outset = 6;
const beside = 2;
const corner = 12;
const innerCorner = 5;
const near = 30;
const clear = 16;
// The view fades out at its foot.
const clearBelow = 48;
const signAt = -42;

const easeMove = "cubic-bezier(0.65, 0, 0.35, 1)";
const eased = (share: number) =>
  share < 0.5 ? 4 * share ** 3 : 1 - (2 - 2 * share) ** 3 / 2;

const marksOf = (root: HTMLElement, id: string | undefined) =>
  id === undefined
    ? []
    : [
        ...root.querySelectorAll<HTMLElement>(
          `[data-change="${CSS.escape(id)}"]`,
        ),
      ];

const markAt = (
  root: HTMLElement,
  id: string | undefined,
  seat: string | undefined,
) => {
  const marks = marksOf(root, id);
  return marks.find(({ dataset }) => dataset["seat"] === seat) ?? marks[0];
};

// The blocks of the text, wherever they stand in boxes around them, and the rows of its lists one by one.
function blocksOf(root: HTMLElement): readonly HTMLElement[] {
  let box: Element = root;
  for (;;) {
    const parts = [...box.children].filter(
      (each): each is HTMLElement => each instanceof HTMLElement,
    );
    const [only] = parts;
    if (parts.length !== 1 || only === undefined)
      return parts.flatMap((each) =>
        each.matches("ul, ol")
          ? [...each.children].filter((row) => row instanceof HTMLElement)
          : [each],
      );
    box = only;
  }
}

function scrollerOf(element: HTMLElement): HTMLElement {
  const page = element.ownerDocument.documentElement;
  for (
    let around = element.parentElement;
    around !== null && around !== page;
    around = around.parentElement
  ) {
    const { overflowY } = getComputedStyle(around);
    if (overflowY === "auto" || overflowY === "scroll") return around;
  }
  return page;
}

// Rows that do not lie over each other, such as the end of one line and the beginning of the next, are bodies of their own.
function bodiesOf(rows: readonly SheetRow[]): readonly (readonly SheetRow[])[] {
  const bodies: SheetRow[][] = [];
  for (const row of rows) {
    const body = bodies.at(-1);
    const above = body?.at(-1);
    const shared =
      above === undefined
        ? 0
        : Math.min(above.right, row.right) - Math.max(above.left, row.left);
    if (body !== undefined && shared >= corner) body.push(row);
    else bodies.push([row]);
  }
  return bodies;
}

const insetOf = (box: HTMLElement) =>
  Number.parseFloat(getComputedStyle(box).getPropertyValue("--change-inset"));

// The ground of a whole block, with as much room around the letters above and below as at the sides.
function groundsOf(
  box: HTMLElement,
  marks: readonly HTMLElement[],
  seat: string | undefined,
  fromBox: (rect: DOMRect) => SheetRow,
): readonly (readonly SheetRow[])[] {
  const inset = insetOf(box);
  const blocks = new Map<HTMLElement, boolean>();
  for (const mark of marks) {
    const block = blockOf(mark) ?? mark;
    blocks.set(
      block,
      blocks.get(block) === true || mark.dataset["seat"] === seat,
    );
  }
  const card = box.querySelector<HTMLElement>(
    ".ui-change-card:not([data-closing])",
  );
  return [...blocks].map(([block, isSeat]) => {
    const frame = listsAround(block).at(-1) ?? block;
    const { lineHeight, fontSize } = getComputedStyle(block);
    const leading =
      (Number.parseFloat(lineHeight) - Number.parseFloat(fontSize)) / 2;
    const room = block.matches("tr") ? 0 : inset - leading;
    const own = fromBox(block.getBoundingClientRect());
    const { left, right } = fromBox(frame.getBoundingClientRect());
    return [
      {
        left: left - inset,
        right: right + inset,
        top: own.top - room,
        bottom:
          isSeat && card !== null
            ? fromBox(card.getBoundingClientRect()).bottom
            : own.bottom + room,
      },
    ];
  });
}

// The signs stand at the edge of the text, whatever box their words are in, and one of them stands for a whole line.
function signsOf(box: HTMLElement, area: DOMRect, zoom: number) {
  const own = getComputedStyle(box);
  const to =
    Number.parseFloat(own.paddingInlineStart) +
    (Number.parseFloat(own.getPropertyValue("--change-sign-at")) || signAt);
  const all = [
    ...box.querySelectorAll<HTMLElement>(".ui-change-mark__sign"),
  ].flatMap((sign) => {
    const words = [
      ...(sign.parentElement
        ?.querySelector(".ui-change-mark__words")
        ?.getClientRects() ?? []),
    ].find(({ width }) => width > 0);
    if (words === undefined) return [];
    const { left, top, width, height } = sign.getBoundingClientRect();
    const margin = getComputedStyle(sign);
    const middle = words.top + words.height / 2;
    return {
      sign,
      height: height / zoom,
      left: to,
      right: to + width / zoom,
      middle: (middle - area.top) / zoom,
      inline: Math.round(
        (Number.parseFloat(margin.marginInlineStart) || 0) +
          to -
          (left - area.left) / zoom,
      ),
      block:
        (Number.parseFloat(margin.marginBlockStart) || 0) +
        (middle - (top + height / 2)) / zoom,
      inHand: sign.closest("[data-hand]") !== null,
    };
  });
  return all.map((one, index) => ({
    ...one,
    covered: all.some(
      (other, at) =>
        other !== one &&
        Math.abs(other.middle - one.middle) < one.height / 2 &&
        (other.inHand ? !one.inHand || at < index : !one.inHand && at < index),
    ),
  }));
}

interface Seen {
  readonly held: HTMLElement;
  readonly top: number;
  readonly tops: ReadonlyMap<HTMLElement, number>;
}

interface ThreadEnd {
  readonly left: number;
  readonly right: number;
  readonly middle: number;
}

// From sign to sign of one change in the margin, where it goes over no words: beside the signs of others that stand in
// between, or behind them where there is no room for that.
function threadOf(ends: readonly ThreadEnd[], sheet: number): string {
  return ends
    .flatMap(({ left, right, middle }, index) => {
      const next = ends[index + 1];
      if (next === undefined || next.middle - middle < 24) return [];
      const free = sheet - right;
      if (free < 8)
        return `M${(left + right) / 2} ${middle + 12}V${next.middle - 12}`;
      const bend = free / 2;
      const along = right + bend;
      return [
        `M${right} ${middle}Q${along} ${middle} ${along} ${middle + bend}`,
        `V${next.middle - bend}`,
        `Q${along} ${next.middle} ${right} ${next.middle}`,
      ].join("");
    })
    .join("");
}

interface SteadyProps {
  readonly look: () => Seen | undefined;
  readonly settle: (seen: Seen | undefined) => void;
  readonly children: ReactNode;
}

// Looks where everything stands in the last moment before the text changes, which no hook can.
class Steady extends Component<SteadyProps> {
  override getSnapshotBeforeUpdate() {
    return this.props.look() ?? null;
  }

  override componentDidUpdate(_: SteadyProps, __: unknown, seen: Seen | null) {
    this.props.settle(seen ?? undefined);
  }

  override render() {
    return this.props.children;
  }
}

export interface ProposedChangesProps extends ComponentProps<"div"> {
  /** The ID of the active change, whose reason and buttons are shown. Multiple places can share the same ID. */
  readonly current?: string | undefined;
  /** Called with the ID of the clicked change, or `undefined` when it closes. */
  readonly onCurrentChange?: (id: string | undefined) => void;
  /** The ID of the highlighted change, such as the one whose list row is hovered. */
  readonly lit?: string | undefined;
  /** Called with the ID of the change under the pointer, or `undefined` when the pointer leaves. */
  readonly onPoint?: (id: string | undefined) => void;
  /** `paragraph` highlights the whole passage, with both versions inline and the actions below. `card` shows the new text below the old one. `bar` shows both versions inline with a small bar. */
  readonly form?: ChangeForm;
  /** Shows the `changeKeys` shortcuts in tooltips. */
  readonly showsKeys?: boolean;
}

// A text with proposed changes in it, each a quiet mark, and one of them in hand. Whatever opens, closes or is exchanged,
// the words in hand keep their place on the screen and the lines below move once.
export function ProposedChanges({
  current,
  onCurrentChange,
  lit,
  onPoint,
  form = "paragraph",
  showsKeys = false,
  className,
  children,
  ref,
  ...rest
}: ProposedChangesProps) {
  const root = useRef<HTMLDivElement>(null);
  const ground = useRef<SVGPathElement>(null);
  const thread = useRef<SVGPathElement>(null);
  const frame = useRef(0);
  const drawn = useRef<string>(undefined);
  const focused = useRef<Element>(null);
  const [chosen, setChosen] = useState<{
    readonly id: string;
    readonly seat: string | undefined;
  }>();
  const [pointed, setPointed] = useState<string>();
  const [slots, setSlots] = useState<ReadonlyMap<string, HTMLElement>>(
    new Map(),
  );
  const [first, setFirst] = useState<string>();
  const seat = chosen?.id === current ? (chosen?.seat ?? first) : first;

  const keepSlot = useCallback((id: string, slot: HTMLElement | null) => {
    setSlots((now) => {
      const next = new Map(now);
      if (slot === null) next.delete(id);
      else next.set(id, slot);
      return next;
    });
  }, []);

  const place = useRef({ current, seat });
  useLayoutEffect(() => {
    place.current = { current, seat };
  });

  // The sheet under the words in hand and their card, one body.
  const read = useCallback(() => {
    const box = root.current;
    if (box === null || box.offsetWidth === 0) return undefined;
    const area = box.getBoundingClientRect();
    const zoom = area.width / box.offsetWidth;
    const fromBox = (rect: DOMRect): SheetRow => ({
      left: (rect.left - area.left) / zoom,
      right: (rect.right - area.left) / zoom,
      top: (rect.top - area.top) / zoom,
      bottom: (rect.bottom - area.top) / zoom,
    });
    const { current: id, seat: at } = place.current;
    const marks = marksOf(box, id);
    const card = box.querySelector<HTMLElement>(
      ".ui-change-card:not([data-closing])",
    );
    const signs = signsOf(box, area, zoom);
    const style = getComputedStyle(box);
    const edge = Number.parseFloat(style.paddingInlineStart);
    const room =
      box.clientWidth - edge - Number.parseFloat(style.paddingInlineEnd);
    let shift: number | undefined;
    const sheets = () =>
      marks.flatMap((mark) => {
        const height = Number.parseFloat(getComputedStyle(mark).lineHeight);
        const words = [...mark.querySelectorAll(".ui-change-mark__words")];
        const row = mark.closest("tr");
        const around = wordsAround(mark);
        const isSeat = card !== null && mark.dataset["seat"] === at;
        const inTable = isSeat && row !== null && !row.contains(card);
        const rows = inTable
          ? [fromBox(row.getBoundingClientRect())]
          : linesOf(
              words
                .flatMap((each) => [...each.getClientRects()])
                .filter(({ width }) => width > 0)
                .map((rect) => {
                  const line = fromBox(rect);
                  const middle = (line.top + line.bottom) / 2;
                  return {
                    left: line.left,
                    right: line.right,
                    top: middle - height / 2,
                    bottom: middle + height / 2,
                  };
                }),
            ).map((line, index, { length }) => ({
              ...line,
              left:
                line.left -
                (index === 0 && around.before && line.left > edge + 1
                  ? beside
                  : outset),
              right:
                line.right +
                (index === length - 1 && around.after ? beside : outset),
            }));
        const [begin] = rows;
        const last = rows.at(-1);
        if (begin === undefined || last === undefined) return [];
        if (!isSeat) return bodiesOf(rows);
        const own = fromBox(card.getBoundingClientRect());
        if (form === "bar" && !inTable) {
          const width = own.right - own.left;
          shift = Math.max(
            0,
            Math.min(last.left + outset - edge, room - width + 2 * corner),
          );
        }
        const before = Number.parseFloat(card.style.marginInlineStart) || 0;
        const moved = shift === undefined ? 0 : shift - corner - before;
        // To the side it goes as far as the card, or the longest line where that is hardly longer.
        const widest = Math.max(...rows.map(({ right }) => right));
        const end = own.right + moved;
        const side = end < widest && widest - end < near ? widest : end;
        const sheet = {
          ...own,
          left: own.left + moved,
          right: side,
          top: last.bottom,
          bottom: Math.max(own.bottom, last.bottom),
        };
        const wide = inTable
          ? rows.map((each) => ({
              ...each,
              left: sheet.left,
              right: sheet.right,
            }))
          : rows.map((each, index) => ({
              ...each,
              left:
                Math.abs(each.left - sheet.left) < corner
                  ? sheet.left
                  : each.left,
              right:
                index < rows.length - 1 || !around.after
                  ? Math.max(side, widest)
                  : each.right,
            }));
        return bodiesOf([...wide, sheet]);
      });
    const shape =
      form === "paragraph" ? groundsOf(box, marks, at, fromBox) : sheets();
    const outline = shape
      .map((body) => sheetShape(body, corner, innerCorner))
      .join("");
    const way = threadOf(
      signs.filter(({ inHand }) => inHand),
      edge - (form === "paragraph" ? insetOf(box) : corner),
    );
    return () => {
      for (const { sign, inline, block, covered } of signs) {
        sign.style.marginInlineStart = `${inline}px`;
        sign.style.marginBlockStart = `${block}px`;
        sign.toggleAttribute("data-covered", covered);
      }
      if (card !== null && shift !== undefined)
        card.style.marginInlineStart = `${Math.round(shift - corner)}px`;
      ground.current?.setAttribute("d", outline);
      thread.current?.setAttribute("d", way);
      return undefined;
    };
  }, [form]);

  const look = useCallback((): Seen | undefined => {
    const box = root.current;
    if (box === null) return undefined;
    const { activeElement } = box.ownerDocument;
    focused.current = box.contains(activeElement) ? activeElement : null;
    const blocks = blocksOf(box);
    const view = scrollerOf(box);
    const edge =
      view === box.ownerDocument.documentElement
        ? 0
        : view.getBoundingClientRect().top;
    const before = place.current;
    const held =
      markAt(box, current, chosen?.id === current ? chosen?.seat : undefined) ??
      markAt(box, before.current, before.seat) ??
      blocks.find((block) => block.getBoundingClientRect().bottom > edge);
    return held === undefined
      ? undefined
      : {
          held,
          top: held.getBoundingClientRect().top,
          tops: new Map(
            blocks.map((block) => [block, block.getBoundingClientRect().top]),
          ),
        };
  }, [current, chosen]);

  const settle = (seen: Seen | undefined) => {
    const box = root.current;
    if (box === null) return;
    const key = `${current} ${seat}`;
    const isOther = drawn.current !== key;
    const sheet = ground.current;
    if (isOther && sheet !== null) {
      drawn.current = key;
      if (sheet.getAttribute("d") && !still()) {
        const old = sheet.cloneNode();
        sheet.before(old);
        if (old instanceof SVGPathElement)
          void old
            .animate([{ opacity: 1 }, { opacity: 0 }], fadeMs)
            .finished.then(() => old.remove());
      }
      if (!still()) sheet.animate([{ opacity: 0 }, { opacity: 1 }], fadeMs);
    }
    if (seen === undefined || !seen.held.isConnected) {
      read()?.();
      return;
    }
    const { held, top: from } = seen;
    const now = held.getBoundingClientRect().top;
    let moves = isOther || Math.abs(now - from) > 0.5;
    const isStill = still();
    for (const [block, before] of seen.tops) {
      if (!block.isConnected || block.contains(held)) continue;
      const way = before - from - (block.getBoundingClientRect().top - now);
      if (Math.abs(way) <= 0.5) continue;
      moves = true;
      if (!isStill)
        block.animate([{ translate: `0 ${way}px` }, { translate: "0 0" }], {
          duration: passageMs,
          easing: easeMove,
        });
    }
    if (!moves) {
      read()?.();
      return;
    }
    const scroller = scrollerOf(box);
    const isPage = scroller === box.ownerDocument.documentElement;
    const view = scroller.getBoundingClientRect();
    const [upper, lower] = isPage
      ? [0, scroller.clientHeight]
      : [view.top, view.bottom];
    const card = box.querySelector(".ui-change-card:not([data-closing])");
    // Asked anew on the way, for the card learns only then how many lines it has.
    const placeOf = () => {
      if (!isOther || current === undefined) return from;
      const words = held.getBoundingClientRect();
      const whole =
        form === "paragraph"
          ? (blockOf(held)?.getBoundingClientRect() ?? words)
          : words;
      const below = card?.getBoundingClientRect().top ?? words.bottom;
      const inside = card?.querySelector(".ui-change-card__inside");
      const end =
        from +
        (below - words.top) +
        (inside?.getBoundingClientRect().height ?? 0) +
        clearBelow;
      return Math.max(
        upper + clear + (words.top - whole.top),
        from - Math.max(0, end - lower),
      );
    };
    cancelAnimationFrame(frame.current);
    const begun = performance.now();
    const hold = (share: number) => {
      const off =
        held.getBoundingClientRect().top -
        (from + (placeOf() - from) * eased(share));
      if (Math.abs(off) > 0.5) scroller.scrollTop += off;
      read()?.();
    };
    const letGo = () => {
      cancelAnimationFrame(frame.current);
      scroller.removeEventListener("wheel", letGo);
      scroller.removeEventListener("touchmove", letGo);
    };
    const step = (at: number) => {
      const share = Math.min(1, Math.max(0, (at - begun) / (passageMs + 30)));
      if (!held.isConnected) return;
      hold(share);
      if (share < 1) frame.current = requestAnimationFrame(step);
      else letGo();
    };
    if (isStill) {
      hold(1);
      return;
    }
    scroller.addEventListener("wheel", letGo, { passive: true });
    scroller.addEventListener("touchmove", letGo, { passive: true });
    hold(0);
    frame.current = requestAnimationFrame(step);
  };

  useLayoutEffect(() => {
    const box = root.current;
    if (box === null) return;
    setFirst(markAt(box, current, undefined)?.dataset["seat"]);
    // A change that was taken and is open again has places of its own anew.
    setChosen((last) =>
      markAt(box, last?.id, last?.seat)?.dataset["seat"] === last?.seat
        ? last
        : undefined,
    );
    const active = focused.current;
    if (active === null) return;
    // The button that was pressed is gone with its card, so the keys go on from the next change.
    const next = markAt(box, current, place.current.seat);
    if (next !== undefined) next.focus({ preventScroll: true });
    else if (active.closest(".ui-change-card, .ui-change-mark") !== null)
      box.focus({ preventScroll: true });
  }, [current]);

  useEffect(() => {
    const box = root.current;
    if (box === null) return undefined;
    const watch = watchSize(read);
    watch.observe(box);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [read]);

  const inText = useMemo(
    (): ChangesInText => ({
      Mark: ChangeMark,
      form,
      showsKeys,
      current,
      seat,
      lit: lit ?? pointed,
      choose: (id, at) => {
        setChosen(id === undefined ? undefined : { id, seat: at });
        onCurrentChange?.(id);
      },
      point: (id) => {
        setPointed(id);
        onPoint?.(id);
      },
      slots,
      keepSlot,
    }),
    [
      form,
      showsKeys,
      current,
      seat,
      lit,
      pointed,
      slots,
      keepSlot,
      onCurrentChange,
      onPoint,
    ],
  );

  return (
    <div
      tabIndex={-1}
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-proposed-changes", className)}
      data-form={form}
    >
      <ChangesInTextContext value={inText}>
        <Steady look={look} settle={settle}>
          {children}
        </Steady>
      </ChangesInTextContext>
      <svg className="ui-proposed-changes__ground" aria-hidden>
        <path ref={ground} />
        <path ref={thread} className="ui-proposed-changes__thread" />
      </svg>
    </div>
  );
}

export interface ChangeSlotProps {
  /** The ID of the change whose card opens here. */
  readonly of: string;
  /** Renders the slot as a table row that spans this many columns. */
  readonly colSpan?: number;
}

// Where the card of a change opens when it has no room in the line of its words: below the row of a table, or at the
// beginning of the text under a heading.
export function ChangeSlot({ of, colSpan }: ChangeSlotProps) {
  const keep = use(ChangesInTextContext)?.keepSlot;
  const hold = useCallback(
    (slot: HTMLElement | null) => keep?.(of, slot),
    [keep, of],
  );
  if (colSpan === undefined)
    return (
      <span ref={hold} className="ui-change-room" contentEditable={false} />
    );
  return (
    <tr className="ui-change-row">
      <td ref={hold} colSpan={colSpan} />
    </tr>
  );
}
