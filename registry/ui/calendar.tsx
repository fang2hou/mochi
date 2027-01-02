"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  Fragment,
  type KeyboardEvent,
  type Ref,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button, IconButton } from "./button";
import {
  bandsOf,
  blanksBefore,
  type Day,
  type DayRange,
  daysIn,
  isoOf,
  isRedWeekday,
  type Month,
  monthsBetween,
  movedDay,
  parseIso,
  type RangeUnit,
  rangeOf,
  sameMonth,
  shiftMonth,
  today,
  todayInUtc,
  type Weekday,
  weekStartOf,
} from "./calendar-days";
import { Icon } from "./icon";
import { FormValue } from "./form-value";
import { classes } from "./part";
import { pressClass } from "./press";
import {
  formatDate,
  formatDigits,
  formatMonth,
  weekdayName,
} from "./time-format";
import { watchSize } from "./together";
import { useUiLocale, useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./calendar.css";

export type { DayRange, RangeUnit } from "./calendar-days";

// What a calendar and the field that opens one have in common.
export interface CalendarOptions {
  /** The earliest selectable date in ISO format, such as `2026-04-01`. */
  readonly min?: string;
  /** The latest selectable date in ISO format, such as `2026-04-30`. */
  readonly max?: string;
  /**
   * Returns `true` for booked or blocked dates, keeping them visible but unselectable except as the checkout date of a
   * stay counted in nights.
   */
  readonly unavailable?: (day: string) => boolean;
  /** Returns a short annotation shown under a date cell, such as a nightly rate. */
  readonly dayNote?: (day: string) => string | undefined;
  /** Shows a button to clear the current selection. */
  readonly clearable?: boolean;
  /** The first day of the week, starting at 0 for Sunday. Defaults to the locale convention. */
  readonly weekStart?: Weekday;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
}

export interface DayChoice {
  readonly mode?: "single";
  readonly unit?: undefined;
  // Dates are written "2026-12-07"; an empty string is no date.
  readonly value?: string | undefined;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** @deprecated It is `onValueChange` now. */
  readonly onChange?: (value: string) => void;
}

export interface RangeChoice {
  /** Enables start-and-end date selection with `range`, displaying two months side by side when space permits. */
  readonly mode: "range";
  /**
   * How ranges are counted: `nights` measures arrival to departure (minimum one night), while `days` includes both
   * endpoints.
   */
  readonly unit?: RangeUnit;
  /** The controlled start and end dates. */
  readonly value?: DayRange | undefined;
  /** The initial start and end dates, when uncontrolled. */
  readonly defaultValue?: DayRange;
  /** Called once both dates are selected, or with empty dates when cleared. */
  readonly onValueChange?: (value: DayRange) => void;
  /** Deprecated alias for `onValueChange`. */
  readonly onChange?: (value: DayRange) => void;
}

// The value in a form: a day as it is, a range "2026-12-07/2026-12-09".
export interface DayFormProps {
  /** The field name submitted with form data. */
  readonly name?: string;
  /** Requires a value before the form can be submitted. */
  readonly required?: boolean;
  /** Marks the control as invalid visually and for screen readers. */
  readonly invalid?: boolean;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
}

interface CalendarOwnProps
  extends
    CalendarOptions,
    DayFormProps,
    Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange"> {
  /** Ref attached to the currently tabbable day button for programmatic focus. */
  readonly dayRef?: Ref<HTMLButtonElement>;
  /** Overrides the default label of the previous month button. */
  readonly previousLabel?: string;
  /** Overrides the default label of the next month button. */
  readonly nextLabel?: string;
  /** Overrides the default label of the button that jumps to today. */
  readonly todayLabel?: string;
  /** Overrides the default label of the clear button. */
  readonly clearLabel?: string;
}

export type CalendarProps = CalendarOwnProps & (DayChoice | RangeChoice);

interface Shown {
  readonly month: Month;
  readonly direction: "none" | "back" | "forward";
}

const stays = () => () => undefined;
const nowhere = () => "";

// A server may be a day ahead of the reader or behind: until the page is taken over, nobody knows which day it is there.
function useToday(): { readonly now: Day; readonly isKnown: boolean } {
  const known = useSyncExternalStore(stays, () => isoOf(today()), nowhere);
  return {
    now: parseIso(known === "" ? todayInUtc() : known) ?? today(),
    isKnown: known !== "",
  };
}

const texts = {
  ja: {
    from: "開始日",
    to: "終了日",
    arrival: "チェックイン",
    departure: "チェックアウト",
    previous: "前の月",
    next: "次の月",
    today: "今日",
    clear: "クリア",
  },
  zh: {
    from: "开始日期",
    to: "结束日期",
    arrival: "入住",
    departure: "退房",
    previous: "上个月",
    next: "下个月",
    today: "今天",
    clear: "清除",
  },
  "zh-Hant": {
    from: "開始日期",
    to: "結束日期",
    arrival: "入住",
    departure: "退房",
    previous: "上個月",
    next: "下個月",
    today: "今天",
    clear: "清除",
  },
  ko: {
    from: "시작일",
    to: "종료일",
    arrival: "체크인",
    departure: "체크아웃",
    previous: "이전 달",
    next: "다음 달",
    today: "오늘",
    clear: "지우기",
  },
  fr: {
    from: "premier jour",
    to: "dernier jour",
    arrival: "arrivée",
    departure: "départ",
    previous: "Mois précédent",
    next: "Mois suivant",
    today: "Aujourd’hui",
    clear: "Effacer",
  },
  en: {
    from: "first day",
    to: "last day",
    arrival: "check-in",
    departure: "check-out",
    previous: "Previous month",
    next: "Next month",
    today: "Today",
    clear: "Clear",
  },
};

const noRange: DayRange = { from: "", to: "" };

export const sentDays = ({ from, to }: DayRange, isRange: boolean): string =>
  isRange && from !== "" ? `${from}/${to}` : from;

// What was chosen, as a range in either mode; a single day is both of its ends.
export function useDays(
  {
    mode,
    value,
    defaultValue,
    onValueChange,
    onChange,
  }: DayChoice | RangeChoice,
  given?: Ref<HTMLElement>,
) {
  const tell = onValueChange ?? onChange;
  const [chosen, change, hold] = useFormValue<
    string | DayRange,
    [],
    HTMLElement
  >(
    {
      value,
      defaultValue: defaultValue ?? (mode === "range" ? noRange : ""),
      onValueChange: tell as ((value: string | DayRange) => void) | undefined,
    },
    given,
  );
  const days =
    typeof chosen === "string" ? { from: chosen, to: chosen } : chosen;
  return [
    days,
    (next: DayRange) => change(mode === "range" ? next : next.from),
    hold,
  ] as const;
}
const inset = 16;
const dayGap = 2;

// Two months where both have their full width, as soon as that is known.
function useMonthCount(
  root: RefObject<HTMLElement | null>,
  fullWidth: number | undefined,
): 1 | 2 {
  const [count, setCount] = useState<1 | 2>(2);
  useLayoutEffect(() => {
    const own = root.current;
    if (own === null || fullWidth === undefined) return undefined;
    const measure = () => {
      const width = own.offsetWidth;
      if (width > 0) setCount(width >= fullWidth ? 2 : 1);
    };
    measure();
    const size = watchSize(() => {
      measure();
      return undefined;
    });
    size.observe(own);
    return size.disconnect;
  }, [root, fullWidth]);
  return fullWidth === undefined ? 1 : count;
}

export function Calendar({
  mode,
  value,
  defaultValue,
  onValueChange,
  onChange,
  name,
  required = false,
  invalid = false,
  disabled = false,
  dayRef,
  ref,
  ...rest
}: CalendarProps) {
  const [days, change, hold] = useDays(
    { mode, value, defaultValue, onValueChange, onChange } as DayChoice,
    ref,
  );
  const day = useRef<HTMLButtonElement>(null);
  const tabStop = useJoinedRef(day, dayRef);
  return (
    <FormValue
      isGroup
      value={sentDays(days, mode === "range")}
      name={name}
      required={required}
      disabled={disabled}
      focus={() => day.current?.focus()}
    >
      {(field) => (
        <CalendarSheet
          role="group"
          aria-labelledby={field["aria-labelledby"]}
          aria-describedby={field["aria-describedby"]}
          {...rest}
          ref={hold}
          isRange={mode === "range"}
          days={days}
          onDays={change}
          dayRef={tabStop}
          invalid={invalid || field["aria-invalid"] === true}
          disabled={field.disabled}
          onFocus={(event) => {
            rest.onFocus?.(event);
            field.onFocus(event);
          }}
          onBlur={(event) => {
            rest.onBlur?.(event);
            if (!event.currentTarget.contains(event.relatedTarget))
              field.onBlur(event);
          }}
        />
      )}
    </FormValue>
  );
}

interface CalendarSheetProps
  extends
    CalendarOptions,
    Omit<CalendarOwnProps, "name" | "required" | keyof CalendarOptions> {
  /** Enables date range selection instead of a single date. */
  readonly isRange: boolean;
  /** The range counting mode: `days` for inclusive dates, or `nights` for arrival-to-departure stays. */
  readonly unit?: RangeUnit | undefined;
  /** The selected date range; single-date selections set `from` and `to` to the same date. */
  readonly days: DayRange;
  /** Called with the updated start and end dates on every selection. */
  readonly onDays: (days: DayRange) => void;
}

// The calendar without a place in a form, for a part that has its own there.
export function CalendarSheet({
  isRange,
  unit = "days",
  days: chosen,
  onDays,
  invalid = false,
  disabled = false,
  min,
  max,
  unavailable,
  dayNote,
  clearable = true,
  weekStart: givenWeekStart,
  locale: givenLocale,
  dayRef,
  previousLabel,
  nextLabel,
  todayLabel,
  clearLabel,
  className,
  style,
  ref,
  ...rest
}: CalendarSheetProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    texts,
    {
      previous: previousLabel,
      next: nextLabel,
      today: todayLabel,
      clear: clearLabel,
    },
    locale,
  );
  const weekStart = givenWeekStart ?? weekStartOf(locale);
  const selected = parseIso(chosen.from);
  const { now, isKnown } = useToday();
  const ofNights = isRange && unit === "nights";
  const monthWidth = (dayNote === undefined ? 34 : 44) * 7 + dayGap * 6;
  const root = useRef<HTMLDivElement>(null);
  const count = useMonthCount(
    root,
    isRange ? monthWidth * 2 + inset * 2 : undefined,
  );

  const [opensAt] = useState(selected);
  const [turned, setTurned] = useState<Shown>();
  const shown = turned ?? {
    month: opensAt ?? within(now, min, max),
    direction: "none",
  };
  const [active, setActive] = useState<Day>();
  const [received, setReceived] = useState(chosen);
  // The first of two days, until the other one is chosen, and the day the pointer or the focus is on.
  const [begun, setBegun] = useState<string>();
  const [toward, setToward] = useState<string>();
  const stop = useRef<HTMLButtonElement>(null);
  const holdStop = useJoinedRef(stop, dayRef);
  const takesFocus = useRef(false);

  // The second month is never one in which nothing can be chosen, as long as there is one before.
  const reachesPast =
    count === 2 &&
    max !== undefined &&
    isoOf({ ...shiftMonth(shown.month, 1), day: 1 }) > max &&
    (min === undefined || isoOf({ ...shown.month, day: 1 }) > min);
  const first = reachesPast ? shiftMonth(shown.month, -1) : shown.month;
  const months = [first, shiftMonth(first, 1)].slice(0, count);
  const last = months.at(-1) ?? first;

  const show = (month: Month) => {
    const distance = monthsBetween(first, month);
    if (distance === 0) return;
    setTurned({ month, direction: distance < 0 ? "back" : "forward" });
  };
  const reveal = (day: Day) => {
    if (monthsBetween(first, day) < 0) show(day);
    else if (monthsBetween(last, day) > 0) show(shiftMonth(day, 1 - count));
  };

  if (chosen.from !== received.from || chosen.to !== received.to) {
    setReceived(chosen);
    setBegun(undefined);
    if (selected !== undefined) reveal(selected);
  }

  const inView = (day: Day | undefined) =>
    day !== undefined && months.some((month) => sameMonth(day, month))
      ? day
      : undefined;
  const allowed = (iso: string) =>
    !disabled &&
    (min === undefined || iso >= min) &&
    (max === undefined || iso <= max);
  const isTaken = (iso: string) => unavailable?.(iso) ?? false;
  // Where the first day of a stay is chosen, a taken one can still be the last.
  const isClosed = (iso: string) =>
    isTaken(iso) &&
    !(
      ofNights &&
      begun !== undefined &&
      iso > begun &&
      rangeOf(begun, iso, unavailable, unit) !== undefined
    );
  const tabStop =
    inView(active) ??
    inView(selected) ??
    (allowed(isoOf(now)) ? inView(now) : undefined) ??
    inView(within({ ...first, day: 1 }, min, max)) ??
    ({ ...first, day: 1 } satisfies Day);

  // A day in another month exists only once that month is drawn.
  useLayoutEffect(() => {
    if (!takesFocus.current) return;
    takesFocus.current = false;
    stop.current?.focus();
  }, [active]);

  const moveFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && begun !== undefined) {
      event.stopPropagation();
      setBegun(undefined);
      return;
    }
    const moved = movedDay(
      event.key,
      tabStop,
      weekStart,
      getComputedStyle(event.currentTarget).direction === "rtl",
    );
    if (moved === undefined) return;
    event.preventDefault();
    takesFocus.current = true;
    const next = within(moved, min, max);
    setActive(next);
    reveal(next);
  };

  const pick = (day: Day) => {
    const iso = isoOf(day);
    if (!allowed(iso) || isClosed(iso)) return;
    reveal(day);
    if (!isRange) {
      onDays({ from: iso, to: iso });
      return;
    }
    const range =
      begun === undefined ? undefined : rangeOf(begun, iso, unavailable, unit);
    setToward(iso);
    setBegun(range === undefined ? iso : undefined);
    if (range !== undefined) onDays(range);
  };
  const clear = () => {
    setBegun(undefined);
    onDays(noRange);
  };

  const coming =
    begun === undefined || toward === undefined || !allowed(toward)
      ? undefined
      : rangeOf(begun, toward, unavailable, unit);
  const drawn =
    begun === undefined ? chosen : (coming ?? { from: begun, to: begun });

  const drawDay = (day: Day) => {
    const iso = isoOf(day);
    const date = new Date(day.year, day.month, day.day);
    const taken = isClosed(iso);
    const note = dayNote?.(iso);
    const isStop = iso === isoOf(tabStop);
    const isEnd =
      begun === undefined
        ? iso === drawn.from || iso === drawn.to
        : iso === begun;
    const isWithin =
      isRange && drawn.from !== "" && iso >= drawn.from && iso <= drawn.to;
    return (
      <button
        key={day.day}
        ref={isStop ? holdStop : undefined}
        type="button"
        className={`ui-calendar__day ui-hover-fade ui-tabular ui-neighbour ${pressClass}`}
        aria-label={[
          formatDate(date.getTime(), locale, {
            year: true,
            month: "long",
            weekday: true,
          }),
          note,
          isRange &&
            isEnd &&
            iso === drawn.from &&
            (ofNights ? text.arrival : text.from),
          isRange &&
            isEnd &&
            iso === drawn.to &&
            begun === undefined &&
            (ofNights ? text.departure : text.to),
        ]
          .filter(Boolean)
          .join(", ")}
        aria-pressed={isEnd || (isWithin && begun === undefined)}
        aria-current={isKnown && iso === isoOf(now) ? "date" : undefined}
        aria-disabled={taken || undefined}
        disabled={!allowed(iso)}
        tabIndex={isStop ? 0 : -1}
        data-day={day.day}
        data-red={isRedWeekday(date.getDay(), locale) || undefined}
        data-within={(isWithin && !isEnd) || undefined}
        onClick={() => pick(day)}
        onFocus={() => {
          setActive(day);
          setToward(iso);
        }}
        onPointerEnter={
          begun === undefined
            ? undefined
            : ({ pointerType }) => {
                if (pointerType !== "touch") setToward(iso);
              }
        }
      >
        {note === undefined ? (
          formatDigits(day.day, locale)
        ) : (
          <>
            <span>{formatDigits(day.day, locale)}</span>
            <span className="ui-calendar__note">{note}</span>
          </>
        )}
      </button>
    );
  };

  const drawMonth = (month: Month, index: number) => {
    const Box = isRange ? "div" : Fragment;
    return (
      <Box key={index}>
        <div className="ui-calendar__weekdays" aria-hidden>
          {Array.from({ length: 7 }, (_, place) => {
            const weekday = (weekStart + place) % 7;
            return (
              <span
                key={weekday}
                className="ui-calendar__weekday"
                data-red={isRedWeekday(weekday, locale) || undefined}
              >
                {weekdayName(weekday, locale)}
              </span>
            );
          })}
        </div>
        <div
          key={`${month.year}-${month.month}`}
          className="ui-calendar__days"
          data-direction={shown.direction}
          onKeyDown={moveFocus}
          onPointerLeave={
            begun === undefined ? undefined : () => setToward(undefined)
          }
        >
          {isRange &&
            drawn.from !== drawn.to &&
            bandsOf(month, weekStart, drawn).map(({ week, before, after }) => (
              <span
                key={`band-${week}`}
                aria-hidden
                className="ui-calendar__band"
                data-coming={begun !== undefined || undefined}
                style={
                  {
                    gridRow: `${week + 1} / span 1`,
                    "--band-before": before,
                    "--band-after": after,
                  } as CSSProperties
                }
              />
            ))}
          {Array.from(
            { length: blanksBefore(month, weekStart) },
            (_, blank) => (
              <span key={`blank-${blank}`} aria-hidden />
            ),
          )}
          {Array.from({ length: daysIn(month) }, (_, day) =>
            drawDay({ ...month, day: day + 1 }),
          )}
        </div>
      </Box>
    );
  };

  const grids = months.map(drawMonth);
  return (
    <div
      lang={givenLocale}
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-calendar ui-chrome", className)}
      data-mode={isRange ? "range" : undefined}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      data-noted={dayNote === undefined ? undefined : ""}
      style={
        isRange
          ? ({
              "--calendar-month": `${monthWidth}px`,
              "--calendar-months": count,
              ...style,
            } as CSSProperties)
          : style
      }
    >
      <div className="ui-calendar__head">
        <IconButton
          label={text.previous}
          size="compact"
          tone="plain"
          disabled={min !== undefined && isoOf({ ...first, day: 1 }) <= min}
          onClick={() => show(shiftMonth(first, -1))}
        >
          <Icon icon={ChevronLeft} />
        </IconButton>
        {months.map((month, index) => (
          <strong
            key={index}
            className="ui-calendar__title ui-tabular"
            style={isRange ? { gridColumn: index + 1 } : undefined}
            aria-live="polite"
          >
            {formatMonth(month.year, month.month, locale)}
          </strong>
        ))}
        <IconButton
          label={text.next}
          size="compact"
          tone="plain"
          tooltipAlign="end"
          disabled={
            max !== undefined && isoOf({ ...last, day: daysIn(last) }) >= max
          }
          onClick={() => show(shiftMonth(first, 1))}
        >
          <Icon icon={ChevronRight} />
        </IconButton>
      </div>
      {isRange ? <div className="ui-calendar__months">{grids}</div> : grids}
      <div className="ui-calendar__foot">
        <Button
          tone="plain"
          size="compact"
          disabled={!allowed(isoOf(now)) || isClosed(isoOf(now))}
          onClick={() => pick(now)}
        >
          {text.today}
        </Button>
        {clearable && (
          <Button
            tone="plain"
            size="compact"
            disabled={disabled}
            onClick={clear}
          >
            {text.clear}
          </Button>
        )}
      </div>
    </div>
  );
}

function within(day: Day, min?: string, max?: string): Day {
  const iso = isoOf(day);
  if (min !== undefined && iso < min) return parseIso(min) ?? day;
  if (max !== undefined && iso > max) return parseIso(max) ?? day;
  return day;
}
