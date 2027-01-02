"use client";

import { CheckCheck, X } from "lucide-react";
import {
  type ComponentProps,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./action-bar";
import { Button, IconButton } from "./button";
import { still } from "./glide";
import { Icon } from "./icon";
import { classes } from "./part";
import { presenceProps, tokenMs, usePresence } from "./presence";
import {
  type ChangedPlace,
  ChangeSteps,
  useChangeText,
} from "./proposed-change";
import { Spinner } from "./spinner";
import { StateSign } from "./state-sign";
import { TextMorph } from "./text-morph";
import { watchSize } from "./together";
import { useNarrow } from "./use-narrow";
import "./change-bar.css";

// Long enough to read a sentence.
const doneMs = 2600;
const easeMove = "cubic-bezier(0.65, 0, 0.35, 1)";

export interface ChangeBarProps extends Omit<
  ComponentProps<"div">,
  "title" | "children"
> {
  /** The number of changes, such as “8 suggestions”. The position of the active change replaces it. */
  readonly title: string;
  /** The remaining unresolved locations in text order, each with an `id` and a name. */
  readonly places: readonly ChangedPlace[];
  /** The ID of the active change. */
  readonly current?: string | undefined;
  /** Called with the ID of the previous or next change. */
  readonly onCurrentChange: (id: string) => void;
  /** Called when all changes are accepted. Omit it to disable the button when nothing remains to accept in bulk. */
  readonly onTakeAll?: (() => void) | undefined;
  /** Called when all changes are rejected. */
  readonly onLeaveAll: () => void;
  /** Keeps the bar in place while the agent rewrites the last remaining change. */
  readonly working?: boolean;
  /** The sentence shown for a moment once every change is resolved, before the bar disappears. */
  readonly done?: string;
  /** Shows the `changeKeys` shortcuts in tooltips. */
  readonly showsKeys?: boolean;
  /** Overrides the default label of the accept-all button. */
  readonly takeAllLabel?: string;
  /** Overrides the default label of the reject-all button. */
  readonly leaveAllLabel?: string;
}

// The two buttons for all go behind a sign where the row has no room for them beside the arrows.
function useFolds(isNarrow: boolean) {
  const row = useRef<HTMLDivElement>(null);
  const needed = useRef(0);
  const [folds, setFolds] = useState(false);
  const isFolded = isNarrow || folds;
  useLayoutEffect(() => {
    const own = row.current;
    const bar = own?.parentElement;
    const around = bar?.parentElement;
    if (!own || !bar || !around || isNarrow) return undefined;
    const read = () => {
      if (bar.offsetWidth === 0) return undefined;
      const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(around);
      const { maxWidth } = getComputedStyle(bar);
      const room = Math.min(
        around.clientWidth -
          Number.parseFloat(paddingInlineStart) -
          Number.parseFloat(paddingInlineEnd),
        maxWidth.endsWith("px") ? Number.parseFloat(maxWidth) : Infinity,
      );
      if (!folds)
        needed.current = own.scrollWidth + bar.offsetWidth - own.clientWidth;
      return () => {
        setFolds(needed.current > room + 0.5);
        return undefined;
      };
    };
    const watch = watchSize(read);
    watch.observe(around);
    watch.observe(bar);
    read()?.();
    return watch.disconnect;
  }, [isNarrow, folds]);
  return { row, isFolded };
}

// A text that only settles under the bar does not close it.
const scrollSlack = 8;

interface Size {
  readonly width: number;
  readonly height: number;
  readonly choice: number;
}

// To the fraction: a width cut to whole pixels breaks the row of buttons.
const sizeOf = (box: Element) => {
  const { width, height } = box.getBoundingClientRect();
  return { width, height };
};

// Behind the sign for all the bar opens in its place into the two buttons. They stand where they will be from the first
// frame, and the edge of the bar uncovers them.
function useChoice(row: RefObject<HTMLDivElement | null>, isOffered: boolean) {
  const sign = useRef<HTMLButtonElement>(null);
  const choice = useRef<HTMLSpanElement>(null);
  const before = useRef<Size>(undefined);
  const growth = useRef<Animation>(undefined);
  const [isOpen, setIsOpen] = useState(false);
  if (isOpen && !isOffered) setIsOpen(false);
  const showsAll = isOpen && isOffered;
  const all = usePresence(showsAll, "--duration-screen");

  const turn = useCallback(
    (opens: boolean) => {
      const bar = row.current?.parentElement;
      if (!bar) return;
      before.current = {
        ...sizeOf(bar),
        choice: choice.current ? sizeOf(choice.current).width : 0,
      };
      if (!opens && choice.current?.contains(document.activeElement))
        sign.current?.focus({ preventScroll: true });
      setIsOpen(opens);
    },
    [row],
  );

  useLayoutEffect(() => {
    const from = before.current;
    const bar = row.current?.parentElement;
    const buttons = choice.current;
    before.current = undefined;
    if (!from || !bar) return;
    growth.current?.cancel();
    if (showsAll)
      buttons?.querySelector("button")?.focus({ preventScroll: true });
    const rest = () => {
      buttons?.style.removeProperty("width");
      buttons?.removeAttribute("data-moving");
    };
    rest();
    if (still()) return;
    const to = sizeOf(bar);
    const timing = {
      duration: tokenMs("--duration-screen", document),
      easing: easeMove,
    };
    if (buttons !== null) {
      buttons.style.width = `${showsAll ? sizeOf(buttons).width : from.choice}px`;
      buttons.dataset["moving"] = "";
      const hidden = `inset(${Math.abs(to.height - from.height) - 4}px -4px -4px ${Math.abs(to.width - from.width)}px)`;
      const shown = "inset(-4px)";
      buttons.animate(
        { clipPath: showsAll ? [hidden, shown] : [shown, hidden] },
        timing,
      );
    }
    const grows = bar.animate(
      [
        { width: `${from.width}px`, height: `${from.height}px` },
        { width: `${to.width}px`, height: `${to.height}px` },
      ],
      timing,
    );
    growth.current = grows;
    grows.onfinish = rest;
  }, [row, showsAll]);

  useEffect(() => {
    if (!showsAll) return undefined;
    const bar = row.current?.parentElement;
    const closeFrom = ({ target }: Event) => {
      if (!(target instanceof Node)) return;
      if (!bar?.contains(target)) turn(false);
    };
    const tops = new Map<EventTarget, number>();
    for (let at = bar?.parentElement; at; at = at.parentElement)
      tops.set(at, at.scrollTop);
    const closeByScroll = ({ target }: Event) => {
      const scroller = target === document ? document.documentElement : target;
      if (!(scroller instanceof Element)) return;
      const top = tops.get(scroller) ?? scroller.scrollTop;
      if (Math.abs(scroller.scrollTop - top) > scrollSlack) turn(false);
    };
    const closeByKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      turn(false);
    };
    document.addEventListener("pointerdown", closeFrom, true);
    document.addEventListener("scroll", closeByScroll, true);
    document.addEventListener("keydown", closeByKey, true);
    return () => {
      document.removeEventListener("pointerdown", closeFrom, true);
      document.removeEventListener("scroll", closeByScroll, true);
      document.removeEventListener("keydown", closeByKey, true);
    };
  }, [row, showsAll, turn]);
  return { sign, choice, showsAll, turn, all };
}

// What acts on the changes of a text, floating over it as the `foot` of its `ScrollArea`: which one is in hand and the
// way through them, and what is done with all. It keeps its place and its size whatever it says, and goes once nothing
// is left to decide.
export function ChangeBar({
  title,
  places,
  current,
  onCurrentChange,
  onTakeAll,
  onLeaveAll,
  working = false,
  done,
  showsKeys = false,
  takeAllLabel,
  leaveAllLabel,
  className,
  ...rest
}: ChangeBarProps) {
  const text = useChangeText();
  const { row, isFolded } = useFolds(useNarrow(600));
  const hasPlaces = places.length > 0;
  const isNeeded = hasPlaces || working;
  const [open, setOpen] = useState(isNeeded);
  if (isNeeded && !open) setOpen(true);
  useEffect(() => {
    if (isNeeded || !open) return undefined;
    const timer = window.setTimeout(() => setOpen(false), doneMs);
    return () => window.clearTimeout(timer);
  }, [isNeeded, open]);
  // What fades away goes on saying what it said.
  const at = places.findIndex(({ id }) => id === current);
  const now = at === -1 ? title : `${at + 1} / ${places.length}`;
  const [count, setCount] = useState({ now, title });
  if (hasPlaces && (count.now !== now || count.title !== title))
    setCount({ now, title });
  const [says, setSays] = useState<"working" | "done">("working");
  const saying = working ? "working" : "done";
  if (!hasPlaces && open && says !== saying) setSays(saying);

  const { sign, choice, showsAll, turn, all } = useChoice(
    row,
    isFolded && hasPlaces,
  );
  const decide = (act: (() => void) | undefined) => () => {
    act?.();
    turn(false);
  };
  const buttons = (
    <>
      <Button tone="quiet" size="small" onClick={decide(onLeaveAll)}>
        {leaveAllLabel ?? text.leaveAll}
      </Button>
      <Button
        tone={at === -1 ? "primary" : "quiet"}
        size="small"
        disabled={onTakeAll === undefined}
        onClick={decide(onTakeAll)}
      >
        {takeAllLabel ?? text.takeAll}
      </Button>
    </>
  );
  const steps = (
    <span className="ui-change-bar__steps">
      <TextMorph
        className="ui-change-bar__count ui-chrome"
        text={count.now}
        variants={[count.title, count.now]}
        align={isFolded ? "end" : "center"}
      />
      <ChangeSteps
        {...{ places, current, onCurrentChange, showsKeys }}
        size="small"
      />
    </span>
  );
  return (
    <ActionBar
      framed
      role="group"
      aria-label={title}
      {...rest}
      open={open}
      className={classes("ui-change-bar", className)}
      data-folded={isFolded || undefined}
    >
      <div
        ref={row}
        className="ui-change-bar__row"
        data-away={!hasPlaces || undefined}
        inert={!hasPlaces}
      >
        {isFolded ? (
          <>
            <IconButton
              ref={sign}
              label={showsAll ? text.back : text.all}
              tooltipSide="top"
              size="small"
              className="ui-change-bar__sign"
              data-all={showsAll || undefined}
              onClick={() => turn(!showsAll)}
            >
              <Icon icon={CheckCheck} />
              <Icon icon={X} />
            </IconButton>
            <span
              className="ui-change-bar__rest"
              data-away={showsAll || undefined}
              inert={showsAll}
            >
              {steps}
            </span>
            {all.mounted && (
              <span
                ref={choice}
                className="ui-change-bar__choice ui-button-row"
                {...presenceProps(all.closing)}
              >
                {buttons}
              </span>
            )}
          </>
        ) : (
          <>
            {steps}
            <span className="ui-change-bar__all">{buttons}</span>
          </>
        )}
      </div>
      <div
        className="ui-change-bar__says"
        role="status"
        data-away={hasPlaces || undefined}
      >
        {!hasPlaces && open && (
          <>
            {says === "working" ? (
              <Spinner size={14} />
            ) : (
              <StateSign tone="success" />
            )}
            <span>
              {says === "working" ? text.working : (done ?? text.done)}
            </span>
          </>
        )}
      </div>
    </ActionBar>
  );
}
