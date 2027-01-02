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
import { ChangesInTextContext, type ChangesInText } from "./change-context";
import { blockOf, ChangeMark, listsAround } from "./change-mark";
import { still } from "./glide";
import { classes } from "./part";
import { type SheetRow, sheetShape } from "./sheet-shape";
import { watchSize } from "./together";
import { useJoinedRef } from "./use-joined-ref";
import "./change-in-text.css";

export { type ChangeKeyActions, changeKeys } from "./change-context";

const passageMs = 240;
const fadeMs = 150;
const corner = 12;
// The view fades out at its head and its foot.
const clear = 48;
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

const insetOf = (box: HTMLElement) =>
  Number.parseFloat(getComputedStyle(box).getPropertyValue("--change-inset"));

// The ground of a whole block, with as much room around the letters above and below as at the sides.
function groundsOf(
  box: HTMLElement,
  marks: readonly HTMLElement[],
  seat: string | undefined,
  fromBox: (rect: DOMRect) => SheetRow,
): readonly SheetRow[] {
  const inset = insetOf(box);
  const blocks = new Map<HTMLElement, boolean>();
  for (const mark of marks) {
    const block = blockOf(mark);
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
    return {
      left: left - inset,
      right: right + inset,
      top: own.top - room,
      bottom:
        isSeat && card !== null
          ? Math.max(own.bottom, fromBox(card.getBoundingClientRect()).bottom)
          : own.bottom + room,
    };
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
    const mark = sign.parentElement;
    const shown =
      mark?.querySelector(".ui-changed-text > *") ??
      mark?.querySelector(".ui-change-mark__words");
    const words = [...(shown?.getClientRects() ?? [])].find(
      ({ width }) => width > 0,
    );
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

// From sign to sign of one change in the margin, where it goes over no words, behind the signs of others.
const threadOf = (ends: readonly ThreadEnd[]): string =>
  ends
    .map(({ left, right, middle }, index) => {
      const next = ends[index + 1];
      return next === undefined || next.middle - middle < 24
        ? ""
        : `M${(left + right) / 2} ${middle + 12}V${next.middle - 12}`;
    })
    .join("");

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
  /** Shows the `changeKeys` shortcuts in tooltips. */
  readonly showsKeys?: boolean;
}

// A text with proposed changes in it, each a quiet mark, and one of them in hand: its passage and its foot lie on one
// ground. Whatever opens, closes or is exchanged,
// the words in hand keep their place on the screen and the lines below move once.
export function ProposedChanges({
  current,
  onCurrentChange,
  lit,
  onPoint,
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
  const arrives = useRef(false);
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

  // The ground under the passage in hand, its foot included.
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
    const signs = signsOf(box, area, zoom);
    const outline = groundsOf(box, marksOf(box, id), at, fromBox)
      .map((passage) => sheetShape([passage], corner))
      .join("");
    const way = threadOf(signs.filter(({ inHand }) => inHand));
    return () => {
      for (const { sign, inline, block, covered } of signs) {
        sign.style.marginInlineStart = `${inline}px`;
        sign.style.marginBlockStart = `${block}px`;
        sign.toggleAttribute("data-covered", covered);
      }
      ground.current?.setAttribute("d", outline);
      thread.current?.setAttribute("d", way);
      return undefined;
    };
  }, []);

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
    // A render on the way, as when the foot comes, does not end the way.
    arrives.current ||= isOther;
    let moves = arrives.current || Math.abs(now - from) > 0.5;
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
    const below = Math.max(
      clearBelow,
      Number.parseFloat(getComputedStyle(scroller).scrollPaddingBottom) || 0,
    );
    // On a phone what somebody did not press in the text itself comes to where the thumb is.
    const comesDown =
      chosen?.id !== current && window.matchMedia("(width < 600px)").matches;
    const [upper, lower] = isPage
      ? [0, scroller.clientHeight]
      : [view.top, view.bottom];
    // Asked anew on the way, for the card comes and learns how many lines it has only then.
    const placeOf = () => {
      if (!arrives.current || current === undefined) return from;
      const card = box.querySelector(".ui-change-card:not([data-closing])");
      const words = held.getBoundingClientRect();
      const whole = blockOf(held).getBoundingClientRect();
      const foot = card?.getBoundingClientRect().top ?? words.bottom;
      const inside = card?.querySelector(".ui-change-card__inside");
      const end =
        from +
        (foot - words.top) +
        (inside?.getBoundingClientRect().height ?? 0) +
        below;
      const lowest = from + lower - end;
      return Math.max(
        upper + clear + (words.top - whole.top),
        comesDown ? lowest : Math.min(from, lowest),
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
      arrives.current = false;
      cancelAnimationFrame(frame.current);
      scroller.removeEventListener("wheel", letGo);
      scroller.removeEventListener("touchmove", letGo);
    };
    const step = (at: number) => {
      const share = Math.min(1, Math.max(0, (at - begun) / (passageMs + 30)));
      if (!held.isConnected) {
        letGo();
        return;
      }
      hold(share);
      if (share < 1) frame.current = requestAnimationFrame(step);
      else letGo();
    };
    if (isStill) {
      hold(1);
      letGo();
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
  /** The ID of the change whose reason and buttons open here. */
  readonly of: string;
  /** Renders the slot as a table row that spans this many columns. */
  readonly colSpan: number;
}

// Where the foot of a change in a table opens: a row of its own below that of the cell.
export function ChangeSlot({ of, colSpan }: ChangeSlotProps) {
  const keep = use(ChangesInTextContext)?.keepSlot;
  const hold = useCallback(
    (slot: HTMLElement | null) => keep?.(of, slot),
    [keep, of],
  );
  return (
    <tr className="ui-change-row">
      <td ref={hold} colSpan={colSpan} />
    </tr>
  );
}
