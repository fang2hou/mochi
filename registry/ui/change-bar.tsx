"use client";

import { Check, ChevronUp, X } from "lucide-react";
import {
  type ComponentProps,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./action-bar";
import { Button } from "./button";
import { Icon } from "./icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./menu";
import { classes } from "./part";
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

// The two buttons for all go into a menu where the row has no room for them beside the arrows.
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

  const takeAll = takeAllLabel ?? text.takeAll;
  const leaveAll = leaveAllLabel ?? text.leaveAll;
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
            <Menu>
              <MenuTrigger
                render={
                  <Button
                    tone="quiet"
                    size="small"
                    trailing={<Icon icon={ChevronUp} size={14} />}
                  />
                }
              >
                {text.all}
              </MenuTrigger>
              <MenuContent side="top" align="start" sideOffset={10}>
                <MenuItem
                  disabled={onTakeAll === undefined}
                  onClick={onTakeAll}
                >
                  <Icon icon={Check} />
                  {takeAll}
                </MenuItem>
                <MenuItem onClick={onLeaveAll}>
                  <Icon icon={X} />
                  {leaveAll}
                </MenuItem>
              </MenuContent>
            </Menu>
            {steps}
          </>
        ) : (
          <>
            {steps}
            <span className="ui-change-bar__all">
              <Button tone="quiet" size="small" onClick={onLeaveAll}>
                {leaveAll}
              </Button>
              <Button
                tone={at === -1 ? "primary" : "quiet"}
                size="small"
                disabled={onTakeAll === undefined}
                onClick={onTakeAll}
              >
                {takeAll}
              </Button>
            </span>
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
