"use client";

import { GripVertical, Pin } from "lucide-react";
import {
  type ComponentProps,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { scrollAtEdge, scrollIntoReach } from "./edge-scroll";
import { still } from "./glide";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { followPointer } from "./pointer-drag";
import { tokenMs } from "./presence";
import { freePlaces, orderAfter, placeNear, topsIn } from "./sort-order";
import { useUiLocale } from "./ui-text";
import "./sortable-list.css";

export interface SortableListWords {
  /** The name of the grip, from that of its item. */
  readonly move: (name: string) => string;
  /** How the keyboard moves a row, read with each grip. */
  readonly help: string;
  /** Said when a row that may not move is read. */
  readonly fixed: string;
  /** Said when a row has been picked up or moved. */
  readonly place: (name: string, place: number, count: number) => string;
  /** Said when a row has been dropped. */
  readonly dropped: (name: string, place: number, count: number) => string;
  /** Said when Escape has put a row back. */
  readonly back: (name: string, place: number, count: number) => string;
}

const words: ByLanguage<SortableListWords> = {
  ja: {
    move: (name) => `${name}を移動`,
    help: "スペースキーでつかみ、上下の矢印キーで移動します。もう一度スペースキーで確定、Esc キーで元に戻します。",
    fixed: "固定",
    place: (name, place, count) => `${name}、${count}件中${place}番目`,
    dropped: (name, place, count) =>
      `${name}を${count}件中${place}番目に置きました`,
    back: (name, place, count) =>
      `${name}を元の位置に戻しました。${count}件中${place}番目`,
  },
  zh: {
    move: (name) => `移动${name}`,
    help: "按空格键拿起，用上下方向键移动，再按空格键放下，按 Esc 键放回原处。",
    fixed: "位置固定",
    place: (name, place, count) => `${name}，第 ${place} 项，共 ${count} 项`,
    dropped: (name, place, count) =>
      `${name}已放到第 ${place} 项，共 ${count} 项`,
    back: (name, place, count) =>
      `${name}已放回原处，第 ${place} 项，共 ${count} 项`,
  },
  "zh-Hant": {
    move: (name) => `移動${name}`,
    help: "按空白鍵拿起，用上下方向鍵移動，再按空白鍵放下，按 Esc 鍵放回原處。",
    fixed: "位置固定",
    place: (name, place, count) => `${name}，第 ${place} 項，共 ${count} 項`,
    dropped: (name, place, count) =>
      `${name}已放到第 ${place} 項，共 ${count} 項`,
    back: (name, place, count) =>
      `${name}已放回原處，第 ${place} 項，共 ${count} 項`,
  },
  ko: {
    move: (name) => `${name} 이동`,
    help: "스페이스 키로 집고 위아래 화살표 키로 옮깁니다. 스페이스 키를 다시 누르면 놓고, Esc 키를 누르면 원래 자리로 돌아갑니다.",
    fixed: "고정됨",
    place: (name, place, count) => `${name}, ${count}개 중 ${place}번째`,
    dropped: (name, place, count) =>
      `${name}, ${count}개 중 ${place}번째에 놓음`,
    back: (name, place, count) =>
      `${name}, 원래 자리로 돌아감, ${count}개 중 ${place}번째`,
  },
  fr: {
    move: (name) => `Déplacer ${name}`,
    help: "Espace pour saisir, flèches haut et bas pour déplacer, Espace pour déposer, Échap pour remettre en place.",
    fixed: "Position fixe",
    place: (name, place, count) => `${name}, position ${place} sur ${count}`,
    dropped: (name, place, count) =>
      `${name}, déposé en position ${place} sur ${count}`,
    back: (name, place, count) =>
      `${name}, remis en position ${place} sur ${count}`,
  },
  en: {
    move: (name) => `Move ${name}`,
    help: "Press Space to pick up, the up and down arrows to move, Space to drop, Escape to put back.",
    fixed: "Stays in place",
    place: (name, place, count) => `${name}, place ${place} of ${count}`,
    dropped: (name, place, count) =>
      `${name} dropped at place ${place} of ${count}`,
    back: (name, place, count) =>
      `${name} put back at place ${place} of ${count}`,
  },
};

export interface SortableListProps<Item> extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** The accessible name of the list. */
  readonly label: string;
  /** The items in their present order. */
  readonly items: readonly Item[];
  /** Returns the key of an item, which stays the same wherever it goes. */
  readonly itemKey: (item: Item) => string;
  /** Returns the name of an item, by which its grip and its moves are announced. */
  readonly itemName: (item: Item) => string;
  /** Returns whether an item keeps its place. It has a pin instead of a grip, and the others pass over it. */
  readonly isFixed?: (item: Item) => boolean;
  /** Called with all items in their new order once a row has been dropped at another place. */
  readonly onItemsChange: (items: Item[]) => void;
  /** Renders what stands in a row. `index` is the place the row has at the moment, also while one is dragged. */
  readonly children: (item: Item, index: number) => ReactNode;
  /** Overrides the default texts for the grips and the announcements. */
  readonly words?: Partial<SortableListWords>;
}

interface Held {
  readonly by: "hand" | "keys";
  // The keys of all rows when it was taken: once the list is another one, the row is let go.
  readonly keys: string;
  readonly from: number;
  readonly to: number;
  readonly heights: readonly number[];
  readonly gap: number;
}

const startsAfterPx = 3;

// A list one puts in order by the grips of its rows, with a mouse, a finger or the keys.
export function SortableList<Item>({
  label,
  items,
  itemKey,
  itemName,
  isFixed,
  onItemsChange,
  children,
  words: ownWords,
  className,
  ...rest
}: SortableListProps<Item>) {
  const text = { ...textIn(words, useUiLocale()), ...ownWords };
  const help = useId();
  const list = useRef<HTMLOListElement>(null);
  const [shown, setShown] = useState<Held>();
  const held = useRef<Held>(undefined);
  const frame = useRef(0);
  // Where the rows were seen when one was let go, by their keys, and which it was.
  const seen = useRef<{
    readonly key: string;
    readonly tops: ReadonlyMap<string, number>;
    readonly by: Held["by"];
  }>(undefined);
  const { region, announce } = useAnnouncement();

  const fixed = items.map((item) => isFixed?.(item) ?? false);
  const keys = items.map(itemKey);
  const allKeys = JSON.stringify(keys);
  const hold = shown?.keys === allKeys ? shown : undefined;
  const places = items.map((_, place) => place);
  const order = hold ? orderAfter(fixed, hold.from, hold.to) : places;
  const shifts = (() => {
    if (hold === undefined) return undefined;
    const before = topsIn(places, hold.heights, hold.gap);
    const after = topsIn(order, hold.heights, hold.gap);
    return before.map((top, row) => (after[row] ?? 0) - top);
  })();

  const now = { items, keys, allKeys, fixed, onItemsChange };
  const latest = useRef(now);
  useLayoutEffect(() => {
    latest.current = now;
  });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const rows = () => [...(list.current?.children ?? [])] as HTMLElement[];
  const say = (kind: "place" | "dropped" | "back", row: number, at: number) => {
    const item = latest.current.items[row];
    if (item !== undefined)
      announce(text[kind](itemName(item), at + 1, latest.current.items.length));
  };
  const change = (next: Held) => {
    held.current = next;
    setShown(next);
  };
  const take = (by: Held["by"], from: number) => {
    const all = rows();
    for (const row of all)
      for (const motion of row.getAnimations()) motion.finish();
    change({
      by,
      keys: latest.current.allKeys,
      from,
      to: from,
      heights: all.map((row) =>
        Number.parseFloat(getComputedStyle(row).height),
      ),
      gap: Number.parseFloat(getComputedStyle(list.current!).rowGap) || 0,
    });
  };

  const letGo = (isKept: boolean) => {
    const last = held.current;
    if (last === undefined) return;
    held.current = undefined;
    cancelAnimationFrame(frame.current);
    setShown(undefined);
    const { items, keys, allKeys, fixed, onItemsChange } = latest.current;
    if (last.keys !== allKeys) return;
    const top = list.current?.getBoundingClientRect().top ?? 0;
    seen.current = {
      by: last.by,
      key: keys[last.from] ?? "",
      tops: new Map(
        rows().map((row, at) => [
          keys[at] ?? "",
          row.getBoundingClientRect().top - top,
        ]),
      ),
    };
    const { from, to, by } = last;
    if (!isKept) return say("back", from, from);
    if (to !== from) {
      say("dropped", from, to);
      onItemsChange(orderAfter(fixed, from, to).map((row) => items[row]!));
    } else if (by === "keys") say("dropped", from, to);
  };

  // From where each row was seen to the place it has now; the one that was held stays above until it is there.
  useLayoutEffect(() => {
    const before = seen.current;
    if (before === undefined) return;
    seen.current = undefined;
    const all = rows();
    for (const row of all) row.style.removeProperty("translate");
    // React gives the focus back to a row it has moved, and with it a ring that no hand has asked for.
    const grip = document.activeElement;
    if (
      before.by === "hand" &&
      grip instanceof HTMLElement &&
      list.current?.contains(grip) &&
      grip.matches(":focus-visible")
    ) {
      grip.blur();
      grip.focus({ preventScroll: true, focusVisible: false });
    }
    if (still()) return;
    const top = list.current?.getBoundingClientRect().top ?? 0;
    const ways = all.map((row, at) => {
      const from = before.tops.get(latest.current.keys[at] ?? "");
      return from === undefined
        ? 0
        : from - (row.getBoundingClientRect().top - top);
    });
    all.forEach((row, at) => {
      const by = ways[at] ?? 0;
      if (Math.abs(by) < 0.5) return;
      const zIndex =
        latest.current.keys[at] === before.key ? "var(--layer-raised)" : "auto";
      row.animate(
        [
          { translate: `0px ${by}px`, zIndex },
          { translate: "0px 0px", zIndex },
        ],
        {
          duration: tokenMs("--duration-release", row.ownerDocument),
          easing: getComputedStyle(row).getPropertyValue("--spring-snappy"),
        },
      );
    });
  });

  const drag = (from: number, event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    if (held.current?.by === "hand") return;
    if (held.current !== undefined) flushSync(() => letGo(true));
    const grip = event.currentTarget;
    const row = rows()[from];
    const box = list.current;
    if (row === undefined || box === null) return;
    grip.focus({ preventScroll: true, focusVisible: false });
    take("hand", from);
    const startY = event.clientY;
    const startTop = box.getBoundingClientRect().top;
    let handY = startY;
    let before = 0;
    const follow = (time: number) => {
      const last = held.current;
      if (last?.by !== "hand" || !row.isConnected) return;
      if (last.keys !== latest.current.allKeys) return letGo(false);
      if (before > 0) scrollAtEdge(box, handY, (time - before) / 1000);
      before = time;
      const { fixed } = latest.current;
      const { heights, gap } = last;
      const tops = topsIn(
        fixed.map((_, place) => place),
        heights,
        gap,
      );
      const end = box.clientHeight - (heights[from] ?? 0);
      const scrolled = startTop - box.getBoundingClientRect().top;
      const y = (tops[from] ?? 0) + handY - startY + scrolled;
      const top = Math.min(Math.max(y, 0), end);
      row.style.translate = `0px ${top - (tops[from] ?? 0)}px`;
      const to = placeNear(top, from, fixed, heights, gap);
      if (to !== last.to) change({ ...last, to });
      frame.current = requestAnimationFrame(follow);
    };
    followPointer(event, {
      cursor: "grabbing",
      draw: (x, y) => {
        handY = startY + y;
        if (before === 0 && Math.hypot(x, y) > startsAfterPx)
          follow(performance.now());
      },
      drop: () => {
        if (held.current?.by === "hand") letGo(true);
      },
    });
  };

  const step = (from: number, by: number) => {
    if (held.current === undefined) take("keys", from);
    const last = held.current;
    if (last?.by !== "keys") return;
    const free = freePlaces(fixed);
    const to = free[free.indexOf(last.to) + by];
    if (to === undefined) return;
    change({ ...last, to });
    say("place", from, to);
    const box = list.current;
    if (box === null) return;
    const top =
      box.getBoundingClientRect().top +
      (topsIn(orderAfter(fixed, from, to), last.heights, last.gap)[from] ?? 0);
    scrollIntoReach(
      box,
      top,
      top + (last.heights[from] ?? 0),
      still() ? "instant" : "smooth",
    );
  };
  const press = (from: number, event: KeyboardEvent<HTMLElement>) => {
    const { key, repeat } = event;
    if (key === "Escape" && held.current !== undefined) {
      event.stopPropagation();
      event.preventDefault();
      letGo(false);
    } else if (key === "ArrowUp" || key === "ArrowDown") {
      event.preventDefault();
      step(from, key === "ArrowUp" ? -1 : 1);
    } else if (key === "Enter" && repeat) event.preventDefault();
  };
  // The keys press a button without a count of clicks, and so does a screen reader.
  const toggle = (from: number) => {
    if (held.current !== undefined) return letGo(true);
    take("keys", from);
    say("place", from, from);
  };

  return (
    <div {...rest} className={classes("ui-sortable-list", className)}>
      <ol
        ref={list}
        aria-label={label}
        className="ui-sortable-list__rows"
        data-sorting={hold && ""}
      >
        {items.map((item, row) => {
          const isHeld = hold?.from === row;
          const shift = shifts?.[row] ?? 0;
          return (
            <li
              key={keys[row]}
              className="ui-sortable-list__row ui-lined"
              data-lifted={isHeld ? hold.by : undefined}
              style={
                shift === 0 || (isHeld && hold.by === "hand")
                  ? undefined
                  : { translate: `0px ${shift}px` }
              }
            >
              {fixed[row] ? (
                <span className="ui-sortable-list__pin">
                  <Icon icon={Pin} />
                  <span className="ui-spoken">{text.fixed}</span>
                </span>
              ) : (
                <IconButton
                  label={text.move(itemName(item))}
                  aria-describedby={help}
                  tone="plain"
                  size="compact"
                  tooltip={false}
                  className="ui-sortable-list__grip"
                  disabled={freePlaces(fixed).length < 2}
                  onPointerDown={(event) => drag(row, event)}
                  onKeyDown={(event) => press(row, event)}
                  onClick={(event) => {
                    if (event.detail === 0) toggle(row);
                  }}
                  onBlur={() => {
                    if (held.current?.by === "keys") letGo(true);
                  }}
                >
                  <Icon icon={GripVertical} />
                </IconButton>
              )}
              <div className="ui-sortable-list__content">
                {children(item, order.indexOf(row))}
              </div>
            </li>
          );
        })}
      </ol>
      <span id={help} hidden>
        {text.help}
      </span>
      {region}
    </div>
  );
}
