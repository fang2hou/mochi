"use client";

import {
  Component,
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { still } from "./glide";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import { linesOf } from "./selected-lines";
import { type SheetRow, sheetShape } from "./sheet-shape";
import { pathsOfChange, type ThreadStop } from "./thread-path";
import { watchSize } from "./together";
import { useJoinedRef } from "./use-joined-ref";
import "./change-in-text.css";

export type ChangeForm = "card" | "bar";

export interface ChangesInText {
  readonly form: ChangeForm;
  readonly showsKeys: boolean;
  readonly current: string | undefined;
  // Which of the places of the change in hand holds its buttons.
  readonly seat: string | undefined;
  readonly lit: string | undefined;
  readonly choose: (id: string | undefined, seat?: string) => void;
  readonly point: (id: string | undefined) => void;
  readonly slots: ReadonlyMap<string, HTMLElement>;
  readonly keepSlot: (id: string, slot: HTMLElement | null) => void;
}

export const ChangesInTextContext = createContext<ChangesInText | undefined>(
  undefined,
);

const passageMs = 240;
const fadeMs = 150;
// How far the sheet reaches over the words in hand: less to a side where other words go on in the line.
const outset = 6;
const beside = 2;
// A line that ends this near to the edge of the card ends with it.
const nearEdge = 30;
const corner = 12;
const clear = 16;
const signAt = -42;
// Where the thread between two places of one change runs.
const threadAt = -17;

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

// Whether other words stand before or after it in its block.
function wordsAround(mark: HTMLElement) {
  const block = mark.closest("p, li, td, th, h1, h2, h3, h4, blockquote");
  const range = mark.ownerDocument.createRange();
  const holds = (side: "before" | "after") => {
    if (block === null) return false;
    range.selectNodeContents(block);
    if (side === "before") range.setEndBefore(mark);
    else range.setStartAfter(mark);
    return range.toString().trim() !== "";
  };
  return { before: holds("before"), after: holds("after") };
}

// The signs stand at the edge of the text, whatever box their words are in, and one of them stands for a whole line.
function signsOf(box: HTMLElement, edge: number, zoom: number) {
  const to =
    Number.parseFloat(
      getComputedStyle(box).getPropertyValue("--change-sign-at"),
    ) || signAt;
  const all = [
    ...box.querySelectorAll<HTMLElement>(".ui-change-mark__sign"),
  ].map((sign) => {
    const { left, top, height } = sign.getBoundingClientRect();
    const before = Number.parseFloat(sign.style.marginInlineStart) || 0;
    return {
      sign,
      top,
      height,
      margin: Math.round(before + to - (left - edge) / zoom),
      inHand: sign.closest("[data-hand]") !== null,
    };
  });
  return all.map((one, index) => ({
    ...one,
    covered: all.some(
      (other, at) =>
        other !== one &&
        Math.abs(other.top - one.top) < one.height / 2 &&
        (other.inHand ? !one.inHand || at < index : !one.inHand && at < index),
    ),
  }));
}

interface Seen {
  readonly held: HTMLElement;
  readonly top: number;
  readonly tops: ReadonlyMap<HTMLElement, number>;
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
  /** The id of the change in hand, whose reason and buttons are open. Several places may have the same id. */
  readonly current?: string | undefined;
  /** Called with the id of the change that was pressed, or `undefined` when it is closed. */
  readonly onCurrentChange?: (id: string | undefined) => void;
  /** The id of the change that is lit, such as the one whose row in a list is under the pointer. */
  readonly lit?: string | undefined;
  /** Called with the id of the change the pointer rests on, or `undefined` once it has left. */
  readonly onPoint?: (id: string | undefined) => void;
  /**
   * `card` leaves the words as they are and shows the new ones below them, `bar` shows both in the text with a small bar
   * under them.
   */
  readonly form?: ChangeForm;
  /** Shows the keys of `changeKeys` in the tooltips. */
  readonly showsKeys?: boolean;
}

// A text with proposed changes in it, each a quiet mark, and one of them in hand. Whatever opens, closes or is exchanged,
// the words in hand keep their place on the screen and the lines below move once.
export function ProposedChanges({
  current,
  onCurrentChange,
  lit,
  onPoint,
  form = "card",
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
    const signs = signsOf(box, area.left, zoom);
    const stops: ThreadStop[] = [];
    let shift: number | undefined;
    const shape = marks.flatMap((mark) => {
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
              (index === 0 && around.before && line.left > 1 ? beside : outset),
            right:
              line.right +
              (index === length - 1 && around.after ? beside : outset),
          }));
      const [begin] = rows;
      const last = rows.at(-1);
      if (begin === undefined || last === undefined) return [];
      stops.push({
        left: begin.left,
        middle: (begin.top + Math.min(begin.bottom, begin.top + height)) / 2,
      });
      if (!isSeat) return bodiesOf(rows);
      const own = fromBox(card.getBoundingClientRect());
      if (form === "bar" && !inTable) {
        const width = own.right - own.left;
        shift = Math.max(
          0,
          Math.min(last.left + outset, area.width / zoom - width + 24),
        );
      }
      const moved = shift ?? 0;
      const before = Number.parseFloat(card.style.marginInlineStart) || 0;
      const sheet = {
        ...own,
        left: own.left + (shift === undefined ? 0 : moved - 12 - before),
        right: own.right + (shift === undefined ? 0 : moved - 12 - before),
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
              (index < rows.length - 1 || !around.after) &&
              Math.abs(sheet.right - each.right) < nearEdge
                ? sheet.right
                : each.right,
          }));
      return bodiesOf([...wide, sheet]);
    });
    const outline = shape.map((body) => sheetShape(body, corner)).join("");
    const way = pathsOfChange(stops, threadAt).join("");
    return () => {
      for (const { sign, margin, covered } of signs) {
        sign.style.marginInlineStart = `${margin}px`;
        sign.toggleAttribute("data-covered", covered);
      }
      if (card !== null && shift !== undefined)
        card.style.marginInlineStart = `${Math.round(shift - 12)}px`;
      ground.current?.setAttribute("d", outline);
      thread.current?.setAttribute("d", way);
      return undefined;
    };
  }, [form]);

  const look = useCallback((): Seen | undefined => {
    const box = root.current;
    if (box === null) return undefined;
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
    const card = box.querySelector(
      ".ui-change-card:not([data-closing]) .ui-change-card__inside",
    );
    let to = from;
    if (isOther && current !== undefined) {
      const end =
        from +
        held.getBoundingClientRect().height +
        (card?.getBoundingClientRect().height ?? 0) +
        clear;
      to = Math.max(upper + clear, from - Math.max(0, end - lower));
    }
    cancelAnimationFrame(frame.current);
    const begun = performance.now();
    const hold = (share: number) => {
      const off =
        held.getBoundingClientRect().top - (from + (to - from) * eased(share));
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
    const active = box.ownerDocument.activeElement;
    if (active === null || active === box.ownerDocument.body) return;
    if (!box.contains(active)) return;
    // The button that was pressed is gone with its card, so the keys go on from the next change.
    const next = markAt(box, current, place.current.seat);
    if (next !== undefined) next.focus({ preventScroll: true });
    else if (active.closest(".ui-change-card") !== null)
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
  /** The id of the change whose card opens here. */
  readonly of: string;
  /** Makes it a row of a table that goes over so many columns. */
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

export interface ChangeKeyActions {
  readonly onNext?: () => void;
  readonly onPrevious?: () => void;
  readonly onTake?: () => void;
  readonly onLeave?: () => void;
  readonly onUndo?: () => void;
}

export const keysOfChange = {
  next: ["alt", "down"],
  previous: ["alt", "up"],
  take: ["mod", "enter"],
  leave: ["mod", "backspace"],
  undo: ["mod", "Z"],
} as const;

// For `onKeyDown` of everything around the text, its list and its bar. A field keeps the keys it has itself.
export const changeKeys =
  ({ onNext, onPrevious, onTake, onLeave, onUndo }: ChangeKeyActions) =>
  (event: KeyboardEvent) => {
    if (event.defaultPrevented || isComposing(event)) return;
    const { target, key, altKey, shiftKey } = event;
    const isMod = event.metaKey || event.ctrlKey;
    const isField =
      target instanceof Element && target.matches("input, textarea");
    const isWritten =
      isField || (target instanceof HTMLElement && target.isContentEditable);
    const action = ((): (() => void) | undefined => {
      if (altKey && !isMod && key === "ArrowDown") return onNext;
      if (altKey && !isMod && key === "ArrowUp") return onPrevious;
      if (!isMod || altKey || shiftKey) return undefined;
      if (key === "Enter" && !isField) return onTake;
      if (isWritten) return undefined;
      if (key === "Backspace") return onLeave;
      return key.toLowerCase() === "z" ? onUndo : undefined;
    })();
    if (action === undefined) return;
    event.preventDefault();
    action();
  };
