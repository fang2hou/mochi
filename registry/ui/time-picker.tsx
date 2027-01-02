"use client";

import { Clock } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  type Ref,
  type RefObject,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { Button } from "./button";
import { FieldBox } from "./field-box";
import { FormValue } from "./form-value";
import { isComposing } from "./is-composing";
import { Icon } from "./icon";
import { type ByLanguage, hasOwnWords, textIn } from "./locale";
import { classes } from "./part";
import { PickerField, type PickerFieldOwnProps } from "./picker-field";
import { Popover, PopoverContent } from "./popover";
import { TimeColumn } from "./time-column";
import { formatClock, formatDuration, formatSpokenClock } from "./time-format";
import {
  type ClockLimits,
  type ClockRange,
  clockOf,
  clockOnAnyDay,
  daySlots,
  endAfter,
  endOfLength,
  endsAfter,
  isFree,
  isNextDay,
  minutesOf,
  slotMinutes,
  startOfLength,
  typedMinutes,
} from "./time-slots";
import { useUiLocale, useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./time-picker.css";

export type { ClockRange } from "./time-slots";

const timesName: ByLanguage<(label: string) => string> = {
  ja: (label) => `${label}の時刻一覧`,
  zh: (label) => `${label}时间列表`,
  "zh-Hant": (label) => `${label}時間清單`,
  ko: (label) => `${label} 시간 목록`,
  fr: (label) => `Horaires pour ${label}`,
  en: (label) => `${label} times`,
};

interface TimePickerOwnProps extends PickerFieldOwnProps {
  /** The interval between consecutive time slots, in minutes. */
  readonly step?: number;
  /** The earliest selectable time, formatted as `09:00`. */
  readonly min?: string;
  /** The latest selectable time, formatted as `18:00`. */
  readonly max?: string;
  /** Marks matching times as booked; they remain visible and unselectable, except as the end of a range. */
  readonly unavailable?: (time: string) => boolean;
  /** Renders the time list directly on the page, such as beside a calendar, rather than inside a popup. */
  readonly inline?: boolean;
  /** Shows a button to clear the current selection. */
  readonly clearable?: boolean;
  /** Overrides the default label of the clear button. */
  readonly clearLabel?: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
}

interface TimeChoice {
  readonly mode?: "single";
  // Times are written "09:30", from "00:00" to "23:59"; an empty string is no time. A form is sent the same.
  readonly value?: string | undefined;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
}

interface ClockRangeChoice {
  /**
   * Pass `range` to select start and end times formatted as `10:00/11:30`; an end earlier than the start wraps to the
   * next day.
   */
  readonly mode: "range";
  /** The controlled start and end times. */
  readonly value?: ClockRange | undefined;
  /** The initial start and end times, when uncontrolled. */
  readonly defaultValue?: ClockRange;
  /** Called on each selection with both times, or with two empty strings when cleared. */
  readonly onValueChange?: (value: ClockRange) => void;
  /** Overrides the default text for the start time. */
  readonly startLabel?: string;
  /** Overrides the default text for the end time. */
  readonly endLabel?: string;
  /** Overrides the default text indicating an end time on the next day. */
  readonly nextDayLabel?: string;
}

export type TimePickerProps = TimePickerOwnProps &
  (TimeChoice | ClockRangeChoice);

// Where the list opens while nothing is chosen.
const morning = 9 * 60;

// Any day whose clock is not put forward or back, for a time that belongs to none.
const onAnyDay = (minutes: number) =>
  new Date(2026, 0, 7, 0, minutes).getTime();

const nearest = (slots: readonly number[], to: number) =>
  slots.reduce(
    (best, each) => (Math.abs(each - to) < Math.abs(best - to) ? each : best),
    slots[0] ?? to,
  );

// One time of the day, or with `mode="range"` a start and an end.
export function TimePicker(props: TimePickerProps) {
  return props.mode === "range" ? (
    <RangePicker {...props} />
  ) : (
    <SinglePicker {...props} />
  );
}

function SinglePicker({
  mode: _mode,
  inline = false,
  label,
  placeholder,
  value,
  defaultValue = "",
  onValueChange,
  step = slotMinutes,
  min,
  max,
  unavailable,
  clearable = !inline,
  clearLabel,
  locale: givenLocale,
  ref,
  ...rest
}: TimePickerOwnProps & TimeChoice) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: { placeholder: "時刻を選択", clear: "クリア" },
      zh: { placeholder: "选择时间", clear: "清除" },
      "zh-Hant": { placeholder: "選擇時間", clear: "清除" },
      ko: { placeholder: "시간 선택", clear: "지우기" },
      fr: { placeholder: "Choisir une heure", clear: "Effacer" },
      en: { placeholder: "Select a time", clear: "Clear" },
    },
    { placeholder, clear: clearLabel },
    locale,
  );
  const [time, change, hold] = useFormValue(
    { value, defaultValue, onValueChange },
    ref as Ref<HTMLElement>,
  );
  const slot = useRef<HTMLDivElement>(null);
  const chosen = minutesOf(time);
  const minutes = daySlots(step, min, max, time);
  const slots = minutes.map((each) => ({
    value: each,
    label: formatClock(onAnyDay(each), locale),
    spoken: formatSpokenClock(onAnyDay(each), locale),
    isTaken: unavailable?.(clockOf(each)) ?? false,
  }));
  const sheet = (states: ColumnStates, close?: () => void) => (
    <>
      <TimeColumn
        {...states}
        label={label}
        slotRef={slot}
        slots={slots}
        selected={chosen}
        anchor={chosen ?? nearest(minutes, morning)}
        onSelect={(next) => {
          change(clockOf(next));
          close?.();
        }}
      />
      {clearable && (
        <Button
          tone="plain"
          size="compact"
          className="ui-time-picker__clear"
          disabled={chosen === undefined}
          onClick={() => {
            change("");
            close?.();
          }}
        >
          {text.clear}
        </Button>
      )}
    </>
  );
  const sent = chosen === undefined ? "" : clockOf(chosen);
  if (inline)
    return (
      <OpenTimes
        {...rest}
        lang={givenLocale}
        label={label}
        sent={sent}
        hold={hold}
        focus={() => slot.current?.focus()}
        className={classes("ui-time-sheet--single", rest.className)}
      >
        {(states) => sheet(states)}
      </OpenTimes>
    );
  return (
    <PickerField
      lang={givenLocale}
      {...rest}
      ref={hold}
      label={label}
      icon={Clock}
      written={
        chosen === undefined
          ? text.placeholder
          : formatClock(onAnyDay(chosen), locale)
      }
      sent={sent}
      popupLabel={textIn(timesName, locale)(label)}
      popupClassName="ui-time-picker"
      initialFocus={slot}
    >
      {(close) => sheet({}, close)}
    </PickerField>
  );
}

interface ColumnStates {
  readonly isInvalid?: boolean;
  readonly disabled?: boolean;
}

interface OpenTimesProps extends Omit<PickerFieldOwnProps, "ref"> {
  readonly sent: string;
  readonly hold: Ref<HTMLElement>;
  readonly focus: () => void;
  readonly isWide?: boolean;
  readonly children: (states: ColumnStates) => ReactNode;
}

// The times without a field that opens them, as one value of a form.
function OpenTimes({
  label,
  name,
  id,
  required,
  invalid = false,
  disabled,
  placeholder: _placeholder,
  sent,
  hold,
  focus,
  isWide = false,
  className,
  children,
  ...rest
}: OpenTimesProps) {
  return (
    <FormValue
      isGroup
      value={sent}
      name={name}
      id={id}
      required={required}
      disabled={disabled}
      focus={focus}
    >
      {(field) => (
        <div
          role="group"
          aria-label={label}
          aria-labelledby={field["aria-labelledby"]}
          aria-describedby={field["aria-describedby"]}
          {...(rest as ComponentProps<"div">)}
          ref={hold as Ref<HTMLDivElement>}
          className={classes("ui-time-sheet ui-chrome", className)}
          data-long-units={isWide || undefined}
          data-disabled={field.disabled || undefined}
        >
          {children({
            isInvalid: invalid || field["aria-invalid"] === true,
            disabled: field.disabled,
          })}
        </div>
      )}
    </FormValue>
  );
}

const noRange: ClockRange = { start: "", end: "" };
const usualLength = 60;

const rangeTexts = {
  ja: {
    clear: "クリア",
    start: "開始",
    end: "終了",
    startTime: "開始時刻",
    endTime: "終了時刻",
    nextDay: "翌日",
    comma: "、",
    to: "〜",
  },
  zh: {
    clear: "清除",
    start: "开始",
    end: "结束",
    startTime: "开始时间",
    endTime: "结束时间",
    nextDay: "次日",
    comma: "，",
    to: "–",
  },
  "zh-Hant": {
    clear: "清除",
    start: "開始",
    end: "結束",
    startTime: "開始時間",
    endTime: "結束時間",
    nextDay: "隔天",
    comma: "，",
    to: "–",
  },
  ko: {
    clear: "지우기",
    start: "시작",
    end: "종료",
    startTime: "시작 시간",
    endTime: "종료 시간",
    nextDay: "다음 날",
    comma: ", ",
    to: "~",
  },
  fr: {
    clear: "Effacer",
    start: "Début",
    end: "Fin",
    startTime: "Heure de début",
    endTime: "Heure de fin",
    nextDay: "+1 j",
    comma: ", ",
    to: "–",
  },
  en: {
    clear: "Clear",
    start: "Start",
    end: "End",
    startTime: "Start time",
    endTime: "End time",
    nextDay: "+1 day",
    comma: ", ",
    to: "–",
  },
};

type RangeText = (typeof rangeTexts)["ja"];

type Side = "start" | "end";

function RangePicker({
  mode: _mode,
  inline = false,
  label,
  placeholder = "--:--",
  value,
  defaultValue = noRange,
  onValueChange,
  step = slotMinutes,
  min,
  max,
  unavailable,
  clearable = !inline,
  clearLabel,
  startLabel,
  endLabel,
  nextDayLabel,
  locale: givenLocale,
  ref,
  ...rest
}: TimePickerOwnProps & ClockRangeChoice) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    rangeTexts,
    {
      clear: clearLabel,
      start: startLabel,
      end: endLabel,
      startTime: startLabel,
      endTime: endLabel,
      nextDay: nextDayLabel,
    },
    locale,
  );
  const [range, change, hold] = useFormValue(
    { value, defaultValue, onValueChange },
    ref as Ref<HTMLElement>,
  );
  const [side, setSide] = useState<Side>("start");
  const [open, setOpen] = useState(false);
  // The heading one types into, where there is no field.
  const [typing, setTyping] = useState<Side>();
  const [asked, setAsked] = useState({ sent: "", length: 0 });
  const slots = {
    start: useRef<HTMLDivElement>(null),
    end: useRef<HTMLDivElement>(null),
  };
  const inputs = {
    start: useRef<HTMLInputElement>(null),
    end: useRef<HTMLInputElement>(null),
  };

  const limits: ClockLimits = { step, min, max, unavailable };
  const start = minutesOf(range.start);
  const givenEnd = minutesOf(range.end);
  const end =
    start === undefined || givenEnd === undefined
      ? undefined
      : endAfter(start, givenEnd);
  const sentAs = (next: ClockRange) => `${next.start}/${next.end}`;
  const sent = end === undefined ? "" : sentAs(range);
  // The length one asked for, also while something taken leaves less of it.
  const length =
    start === undefined || end === undefined
      ? Math.max(usualLength, step)
      : asked.sent === sent
        ? asked.length
        : end - start;
  const give = (from: number, to: number, wished: number) => {
    const next = { start: clockOf(from), end: clockOnAnyDay(to) };
    flushSync(() => {
      setAsked({ sent: sentAs(next), length: wished });
      change(next);
    });
    return true;
  };
  const choose = {
    start: (next: number) => {
      const to = endOfLength(next, length, limits);
      return to !== undefined && give(next, to, length);
    },
    end: (next: number) => {
      if (start === undefined) {
        const from = startOfLength(next, length, limits);
        return from !== undefined && give(from, next, next - from);
      }
      const to = endAfter(start, next);
      return isFree(start, to, limits) && give(start, to, to - start);
    },
  };
  // Without a start the one before the end was only a guess, so that is asked for next.
  const following = (of: Side): Side | undefined =>
    of === "start" ? "end" : start === undefined ? "start" : undefined;
  // Base UI gives no focus back once it has gone from the columns into the field, so that is done here.
  const close = (to: Side) => {
    inputs[to].current?.focus();
    setOpen(false);
  };
  const chosen = (of: Side) => {
    const next = following(of);
    if (next === undefined) close(of);
    else slots[next].current?.focus();
  };

  const clock = (minutes: number) => formatClock(onAnyDay(minutes), locale);
  const typed = (of: Side) => {
    const minutes = of === "start" ? start : end;
    return {
      label: of === "start" ? text.startTime : text.endTime,
      written: minutes === undefined ? "" : clock(minutes),
      placeholder,
      fieldRef: inputs[of],
      onTime: choose[of],
    };
  };
  const columns = (states: ColumnStates) => (
    <RangeColumns
      text={text}
      locale={locale}
      start={start}
      end={end}
      length={length}
      limits={limits}
      states={states}
      side={side}
      slots={slots}
      onSide={setSide}
      onTime={(of, minutes) => {
        if (choose[of](minutes)) chosen(of);
      }}
      onDigit={(of) => {
        if (inline) flushSync(() => setTyping(of));
        inputs[of].current?.focus();
        inputs[of].current?.select();
      }}
      heading={(of) =>
        typing === of && (
          <span className="ui-time-sheet__heading">
            <TypedTime
              {...typed(of)}
              onNext={() => slots[following(of) ?? of].current?.focus()}
              onLeave={() => setTyping(undefined)}
              onKeyDown={(event) => {
                if (event.key !== "Escape") return;
                event.stopPropagation();
                slots[of].current?.focus();
              }}
            />
          </span>
        )
      }
    />
  );
  const clear = clearable && (
    <Button
      tone="plain"
      size="compact"
      className="ui-time-picker__clear"
      disabled={rest.disabled || start === undefined}
      onClick={() => {
        change(noRange);
        close("start");
      }}
    >
      {text.clear}
    </Button>
  );
  if (inline)
    return (
      <OpenTimes
        {...rest}
        lang={givenLocale}
        label={label}
        sent={sent}
        hold={hold}
        focus={() => slots.start.current?.focus()}
        isWide={!hasOwnWords(locale)}
      >
        {(states) => (
          <>
            {columns(states)}
            {clear}
          </>
        )}
      </OpenTimes>
    );
  return (
    <RangeField
      {...rest}
      lang={givenLocale}
      hold={hold}
      label={label}
      sent={sent}
      to={text.to}
      note={end !== undefined && isNextDay(end) ? text.nextDay : undefined}
      side={side}
      onSide={setSide}
      open={open}
      onOpen={setOpen}
      typed={typed}
      inputs={inputs}
      slots={slots}
      popupLabel={textIn(timesName, locale)(label)}
      popupIsWide={!hasOwnWords(locale)}
    >
      {columns({})}
      {clear}
    </RangeField>
  );
}

interface BothSides<Target> {
  readonly start: RefObject<Target | null>;
  readonly end: RefObject<Target | null>;
}

interface RangeFieldProps extends Omit<
  PickerFieldOwnProps,
  "ref" | "placeholder"
> {
  readonly hold: Ref<HTMLElement>;
  readonly sent: string;
  readonly to: string;
  readonly note: string | undefined;
  readonly side: Side;
  readonly onSide: (side: Side) => void;
  readonly open: boolean;
  readonly onOpen: (open: boolean) => void;
  readonly typed: (
    side: Side,
  ) => Omit<TypedTimeProps, "onNext" | "onLeave" | "onKeyDown">;
  readonly inputs: BothSides<HTMLInputElement>;
  readonly slots: BothSides<HTMLDivElement>;
  readonly popupLabel: string;
  readonly popupIsWide: boolean;
  readonly children: ReactNode;
}

// Two times in one frame. The one asked for has the ground of a marked value, whether one types it or presses it in the
// columns below, and the focus may stand in either.
function RangeField({
  label,
  name,
  id,
  required,
  invalid = false,
  disabled,
  hold,
  sent,
  to,
  note,
  side,
  onSide,
  open,
  onOpen,
  typed,
  inputs,
  slots,
  popupLabel,
  popupIsWide,
  className,
  children,
  ...rest
}: RangeFieldProps) {
  const frame = useRef<HTMLElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const holdFrame = useJoinedRef(frame, hold);
  const [direction, setDirection] = useState<string>();
  // Under a finger the first press opens the columns, and only another one on the same time brings the keyboard.
  const [keyboard, setKeyboard] = useState(false);
  const isOwn = (target: EventTarget | null) =>
    target instanceof Node &&
    [frame, popup].some((each) => each.current?.contains(target));
  const setOpen = (next: boolean) => {
    if (next && frame.current !== null)
      setDirection(getComputedStyle(frame.current).direction);
    setKeyboard(false);
    onOpen(next);
  };
  const ask = (of: Side, isTouch: boolean) => {
    const input = inputs[of].current;
    if (isTouch && open && side === of && document.activeElement === input) {
      flushSync(() => setKeyboard(true));
      input?.blur();
    }
    if (!open) setOpen(true);
    onSide(of);
    input?.focus();
    if (input?.dataset["typing"] === undefined) input?.select();
  };
  const half = (of: Side, isDisabled: boolean) => (
    <span
      className="ui-time-field__half"
      data-marked={(open && side === of) || undefined}
      onMouseDown={(event) => {
        if (event.target === inputs[of].current) return;
        event.preventDefault();
        inputs[of].current?.focus();
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (!isDisabled)
          ask(of, (event.nativeEvent as PointerEvent).pointerType === "touch");
      }}
    >
      {of === "end" && note !== undefined && (
        <span className="ui-time-field__day">{note}</span>
      )}
      <TypedTime
        {...typed(of)}
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={isDisabled}
        inputMode={keyboard && side === of ? "numeric" : "none"}
        onFocus={() => onSide(of)}
        onInput={() => {
          if (!open) setOpen(true);
        }}
        onNext={() => {
          if (of === "start") inputs.end.current?.focus();
          else setOpen(false);
        }}
        onKeyDown={(event) => {
          if (!/^Arrow(Up|Down)$/.test(event.key)) return;
          event.preventDefault();
          if (open) slots[of].current?.focus();
          else setOpen(true);
        }}
      />
    </span>
  );
  return (
    <FormValue
      isGroup
      value={sent}
      name={name}
      id={id}
      required={required}
      disabled={disabled}
      focus={() => inputs.start.current?.focus()}
    >
      {(field) => (
        <Popover
          open={open}
          onOpenChange={(next, { event, reason, cancel }) => {
            const towards =
              reason === "focus-out" && event instanceof FocusEvent
                ? event.relatedTarget
                : event.target;
            // The field belongs to what it has opened: one goes to and fro between the two.
            if (
              !next &&
              (reason === "outside-press" || reason === "focus-out") &&
              isOwn(towards)
            ) {
              cancel();
              return;
            }
            if (reason === "escape-key") inputs[side].current?.focus();
            setOpen(next);
          }}
        >
          <FieldBox
            role="group"
            aria-label={label}
            aria-labelledby={field["aria-labelledby"]}
            aria-describedby={field["aria-describedby"]}
            {...rest}
            ref={holdFrame}
            className={classes("ui-time-field ui-chrome", className)}
            data-popup-open={open || undefined}
            data-invalid={
              invalid || field["aria-invalid"] === true || undefined
            }
            data-disabled={field.disabled || undefined}
            trailing={<Icon icon={Clock} />}
            onClick={() => {
              if (field.disabled) return;
              if (open) setOpen(false);
              else ask("start", false);
            }}
            onFocus={field.onFocus}
            onBlur={(event) => {
              if (isOwn(event.relatedTarget)) return;
              if (open && event.relatedTarget !== null) setOpen(false);
              if (!open) field.onBlur(event);
            }}
          >
            <span className="ui-time-field__times">
              {half("start", field.disabled)}
              <span aria-hidden className="ui-time-field__to">
                {to}
              </span>
              {half("end", field.disabled)}
            </span>
          </FieldBox>
          <PopoverContent
            ref={popup}
            anchor={frame}
            align="start"
            initialFocus={false}
            finalFocus={inputs[side]}
            dir={direction}
            aria-label={popupLabel}
            className="ui-time-picker ui-time-picker--range"
            data-long-units={popupIsWide || undefined}
          >
            {children}
          </PopoverContent>
        </Popover>
      )}
    </FormValue>
  );
}

interface RangeColumnsProps {
  readonly text: RangeText;
  readonly locale: string;
  readonly start: number | undefined;
  readonly end: number | undefined;
  readonly length: number;
  readonly limits: ClockLimits;
  readonly states: ColumnStates;
  readonly side: Side;
  readonly slots: BothSides<HTMLDivElement>;
  readonly onSide: (side: Side) => void;
  readonly onTime: (side: Side, minutes: number) => void;
  readonly onDigit: (side: Side) => void;
  // What one types into stands where the heading was.
  readonly heading: (side: Side) => ReactNode;
}

function RangeColumns({
  text,
  locale,
  start,
  end,
  length,
  limits,
  states,
  side,
  slots,
  onSide,
  onTime,
  onDigit,
  heading,
}: RangeColumnsProps) {
  const option = (value: number) => ({
    value,
    label: formatClock(onAnyDay(value), locale),
    spoken: formatSpokenClock(onAnyDay(value), locale),
  });
  const { step, min, max } = limits;
  const starts = daySlots(
    step,
    min,
    max,
    start === undefined ? undefined : clockOf(start),
  )
    .filter((each) => each !== minutesOf(max ?? "") || each === start)
    .map((each) => ({
      ...option(each),
      isTaken: endOfLength(each, length, limits) === undefined,
    }));
  const ends =
    start === undefined
      ? daySlots(step, min, max)
          .slice(1)
          .map((each) => ({
            ...option(each),
            isTaken: startOfLength(each, length, limits) === undefined,
          }))
      : endsAfter(start, limits, end).map((each) => {
          const own = option(each);
          const detail = formatDuration((each - start) * 60_000, locale);
          const note = isNextDay(each) ? text.nextDay : undefined;
          return {
            ...own,
            note,
            detail,
            spoken: [note, own.spoken, detail]
              .filter((part) => part !== undefined)
              .join(text.comma),
            isTaken: !isFree(start, each, limits),
          };
        });
  const column = (of: Side) => ({
    ...states,
    name: text[of],
    label: text[of],
    heading: heading(of),
    isAsked: side === of,
    className: `ui-time-sheet__${of}`,
    slotRef: slots[of],
    onSelect: (minutes: number) => onTime(of, minutes),
    onFocus: () => onSide(of),
    onDigit: () => onDigit(of),
  });
  return (
    <div className="ui-time-sheet__columns">
      <TimeColumn
        {...column("start")}
        slots={starts}
        selected={start}
        anchor={
          start ??
          nearest(
            starts.map((each) => each.value),
            morning,
          )
        }
      />
      <TimeColumn
        // Anew once there is a start, for the times are others then and it opens at the length.
        key={String(start === undefined)}
        {...column("end")}
        slots={ends}
        selected={end}
        anchor={
          end ??
          nearest(
            ends.map((each) => each.value),
            morning + length,
          )
        }
      />
    </div>
  );
}

interface TypedTimeProps extends Omit<
  ComponentProps<"input">,
  "value" | "onChange" | "ref"
> {
  readonly label: string;
  readonly written: string;
  readonly fieldRef: RefObject<HTMLInputElement | null>;
  // Says whether the time can be chosen.
  readonly onTime: (minutes: number) => boolean;
  readonly onNext: () => void;
  readonly onLeave?: () => void;
}

// Takes a time as people type it, once Enter is pressed or the field is left.
function TypedTime({
  label,
  written,
  fieldRef,
  onTime,
  onNext,
  onLeave,
  onFocus,
  onKeyDown,
  ...rest
}: TypedTimeProps) {
  const draft = useRef<string>(undefined);
  const [typed, setTyped] = useState<string>();
  const [isWrong, setWrong] = useState(false);
  const write = (next: string | undefined) => {
    draft.current = next;
    setTyped(next);
    setWrong(false);
  };
  const take = () => {
    if (draft.current === undefined) return written !== "";
    const minutes = typedMinutes(draft.current);
    if (minutes === undefined || !onTime(minutes)) return false;
    write(undefined);
    return true;
  };
  return (
    <input
      inputMode="numeric"
      autoComplete="off"
      {...rest}
      ref={fieldRef}
      className="ui-time-field__time ui-tabular"
      aria-label={label}
      aria-invalid={isWrong || undefined}
      data-typing={typed === undefined ? undefined : ""}
      value={typed ?? written}
      onChange={(event) => write(event.currentTarget.value)}
      onFocus={(event) => {
        onFocus?.(event);
        event.currentTarget.select();
      }}
      onBlur={() => {
        if (!take()) write(undefined);
        onLeave?.();
      }}
      onKeyDown={(event) => {
        if (isComposing(event)) return;
        if (event.key === "Escape") write(undefined);
        onKeyDown?.(event);
        if (event.key !== "Enter") return;
        // With nothing typed and nothing open Enter sends the form, as in any field.
        if (
          draft.current === undefined &&
          event.currentTarget.getAttribute("aria-expanded") === "false"
        )
          return;
        event.preventDefault();
        if (take()) onNext();
        else setWrong(draft.current !== undefined);
      }}
    />
  );
}
