"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ComponentProps, useCallback, useMemo, useState } from "react";
import { IconButton } from "./button";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import {
  type Checks,
  nextOpen,
  openItems,
  type ReviewItem,
  stateOfItem,
  stepFrom,
} from "./review-state";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./review-strip.css";

export type { Check, Checks, ReviewItem } from "./review-state";

export interface ReviewOptions {
  readonly items: readonly ReviewItem[];
  // Without it the hook keeps what was checked itself.
  readonly checks?: Checks;
  readonly onChecksChange?: (checks: Checks) => void;
}

export interface Review {
  readonly checks: Checks;
  readonly current: string | undefined;
  // How many are left to check.
  readonly open: number;
  readonly goTo: (id: string | undefined) => void;
  // The item is checked, as it is or with a correction, and the next open one is the current one.
  readonly check: (id: string, correction?: string) => void;
  // It asks again.
  readonly reopen: (id: string) => void;
  // The current one was reached by checking the one before it, whose buttons are gone: it takes the focus.
  readonly takesFocus: boolean;
}

// The way through what an agent was not sure of, for `ReviewStrip` and the `AgentField`s under it.
export function useReview({
  items,
  checks: given,
  onChecksChange,
}: ReviewOptions): Review {
  const [own, setOwn] = useState<Checks>({});
  const checks = given ?? own;
  const [{ current, takesFocus }, setPlace] = useState(() => ({
    current: nextOpen(items, checks, undefined),
    takesFocus: false,
  }));
  const change = useCallback(
    (next: Checks) => {
      setOwn(next);
      onChecksChange?.(next);
    },
    [onChecksChange],
  );
  return useMemo(
    () => ({
      checks,
      current,
      takesFocus,
      open: openItems(items, checks).length,
      goTo: (id) => setPlace({ current: id, takesFocus: false }),
      check: (id, correction) => {
        const next = { ...checks, [id]: { correction } };
        change(next);
        setPlace({ current: nextOpen(items, next, id), takesFocus: true });
      },
      reopen: (id) => {
        const { [id]: _, ...next } = checks;
        change(next);
        setPlace({ current: id, takesFocus: true });
      },
    }),
    [items, checks, current, takesFocus, change],
  );
}

const counts: ByLanguage<(open: number) => string> = {
  ja: (open) => `残り${open}件`,
  zh: (open) => `还剩 ${open} 项待核对`,
  "zh-Hant": (open) => `剩 ${open} 項待確認`,
  ko: (open) => `남은 항목 ${open}개`,
  fr: (open) => `${open} à vérifier`,
  en: (open) => `${open} left to check`,
};

export interface ReviewStripProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** All fields populated by the agent, in page order. */
  readonly items: readonly ReviewItem[];
  /** The review status of each value, keyed by item ID. */
  readonly checks: Checks;
  /** The ID of the currently focused value. */
  readonly current?: string;
  /** Called with the ID of the target value when navigating. Omit it to hide the previous and next buttons. */
  readonly onCurrentChange?: (id: string) => void;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default text for the status line once all items are reviewed. */
  readonly doneText?: string;
  /** Overrides the default label of the previous button. */
  readonly previousLabel?: string;
  /** Overrides the default label of the next button. */
  readonly nextLabel?: string;
}

// One mark for each value. What needs a look stands up, and lies down with the others once it is checked.
export function ReviewStrip({
  items,
  checks,
  current,
  onCurrentChange,
  label,
  doneText,
  previousLabel,
  nextLabel,
  className,
  ...rest
}: ReviewStripProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: {
        label: "確認の進捗",
        done: "確認完了",
        previous: "前の項目",
        next: "次の項目",
      },
      zh: {
        label: "核对进度",
        done: "已全部核对",
        previous: "上一项",
        next: "下一项",
      },
      "zh-Hant": {
        label: "確認進度",
        done: "已全部確認",
        previous: "上一項",
        next: "下一項",
      },
      ko: {
        label: "검토 진행률",
        done: "모두 확인됨",
        previous: "이전 항목",
        next: "다음 항목",
      },
      fr: {
        label: "Progression des vérifications",
        done: "Tout est vérifié",
        previous: "Élément précédent",
        next: "Élément suivant",
      },
      en: {
        label: "Review progress",
        done: "All checked",
        previous: "Previous field",
        next: "Next field",
      },
    },
    { label, done: doneText, previous: previousLabel, next: nextLabel },
  );
  const open = openItems(items, checks).length;
  const [before, after] = [
    stepFrom(items, current, -1),
    stepFrom(items, current, 1),
  ];
  return (
    <div
      role="group"
      aria-label={text.label}
      {...rest}
      className={classes("ui-review-strip ui-chrome", className)}
      data-done={open === 0 || undefined}
    >
      <span className="ui-review-strip__marks" aria-hidden>
        {items.map((item, index) => (
          <span
            key={item.id}
            className="ui-review-strip__mark"
            data-state={stateOfItem(item, checks)}
            data-current={item.id === current || undefined}
            data-begins={
              (index > 0 && items[index - 1]?.group !== item.group) || undefined
            }
          >
            <span />
          </span>
        ))}
      </span>
      <span className="ui-review-strip__end">
        <span className="ui-review-strip__count ui-tabular" role="status">
          {open === 0 && <DrawnCheck size={16} />}
          <TextMorph
            text={open === 0 ? text.done : textIn(counts, locale)(open)}
          />
        </span>
        {onCurrentChange !== undefined && (
          <span className="ui-review-strip__steps">
            <IconButton
              label={text.previous}
              size="compact"
              tone="plain"
              disabled={before === undefined}
              focusableWhenDisabled
              onClick={() => before !== undefined && onCurrentChange(before)}
            >
              <Icon icon={ChevronLeft} />
            </IconButton>
            <IconButton
              label={text.next}
              size="compact"
              tone="plain"
              tooltipAlign="end"
              disabled={after === undefined}
              focusableWhenDisabled
              onClick={() => after !== undefined && onCurrentChange(after)}
            >
              <Icon icon={ChevronRight} />
            </IconButton>
          </span>
        )}
      </span>
    </div>
  );
}
