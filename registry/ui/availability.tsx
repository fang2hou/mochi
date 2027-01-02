"use client";

import { Moon } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type AvailabilityPerson,
  commonTimes,
  drawnIn,
  hourElsewhere,
  isNightHour,
  missingAt,
  placedIn,
  stretchesOf,
  listNames,
} from "./availability-times";
import { still } from "./glide";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { followPointer } from "./pointer-drag";
import { ScrollArea } from "./scroll-area";
import {
  formatClock,
  formatDate,
  formatDigits,
  weekdayName,
} from "./time-format";
import { slotMinutes, type TimeRange } from "./time-slots";
import { epochOf, momentOf, type TimeZone } from "./time-zone";
import {
  Tooltip,
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "./tooltip";
import { useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import "./availability.css";

export type { AvailabilityPerson, BusyTime } from "./availability-times";

export interface AvailabilityZone {
  // Short, for it stands at the head of a narrow column: "SF".
  readonly label: string;
  // How many minutes the clocks there go ahead of the times shown, or behind them.
  readonly offset: number;
}

export interface AvailabilityProps extends Omit<
  ComponentProps<"div">,
  "children" | "onChange"
> {
  /** Start-of-day timestamps in Unix milliseconds for each displayed column, scrolling horizontally on overflow. */
  readonly days: readonly number[];
  /** The first visible hour of the grid, from 0 to 24. */
  readonly from?: number;
  /** The last visible hour of the grid, from 0 to 24. */
  readonly to?: number;
  /** Participants overlaid on the grid, each with their busy time intervals. */
  readonly people: readonly AvailabilityPerson[];
  /** The meeting duration in minutes selected when pressing a time slot. */
  readonly minutes?: number;
  /** The selected time slot, containing `start` and `end`. */
  readonly value?: TimeRange | undefined;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (range: TimeRange) => void;
  /** Suggested time ranges highlighted among the mutually available slots. */
  readonly proposals?: readonly TimeRange[];
  /** A secondary time zone axis displayed along the opposite edge of the grid. */
  readonly zone?: AvailabilityZone;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
  /**
   * Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes
   * smoothly over it.
   */
  readonly wheelSideways?: boolean;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default text for slots where everyone is available. */
  readonly freeText?: string;
  /** Overrides the default text for slots where one person is busy, including their name. */
  readonly oneText?: string;
  /** Overrides the default text for slots where multiple people are busy, including the count. */
  readonly severalText?: string;
}

const missingWords: ByLanguage<(names: string) => string> = {
  ja: (names) => `${names}は都合がつきません`,
  zh: (names) => `${names}没空`,
  "zh-Hant": (names) => `${names}沒空`,
  ko: (names) => `참여하기 어려움: ${names}`,
  fr: (names) => `Indisponibles\u00a0: ${names}`,
  en: (names) => `Unavailable: ${names}`,
};

const minuteMs = 60_000;
const hourMs = 60 * minuteMs;
const namedFromMinutes = 30;

const spanOf = (
  day: number,
  from: number,
  to: number,
  timeZone: TimeZone,
): TimeRange => {
  const date = momentOf(day, timeZone);
  return {
    start: epochOf(date, from * 60, timeZone),
    end: epochOf(date, to * 60, timeZone),
  };
};

const placeOf = ({ start, end }: TimeRange, day: TimeRange) =>
  ({
    "--at": (start - day.start) / hourMs,
    "--for": (end - start) / hourMs,
  }) as CSSProperties;

// The free time of several people in one week. Each calendar lies over the days like a sheet, and where all of them
// leave an opening the ground shines through.
export function Availability({
  days,
  from = 9,
  to = 19,
  people,
  minutes = 60,
  value,
  onValueChange,
  proposals = [],
  zone,
  timeZone: givenZone,
  wheelSideways,
  label,
  freeText,
  oneText,
  severalText,
  className,
  style,
  ...rest
}: AvailabilityProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: {
        label: "空き状況",
        free: "全員空き",
        one: "1人予定あり",
        several: "複数人予定あり",
        chosen: "選択中の時間",
      },
      zh: {
        label: "空闲时段",
        free: "全员有空",
        one: "1 人忙碌",
        several: "多人忙碌",
        chosen: "已选时段",
      },
      "zh-Hant": {
        label: "空檔時段",
        free: "全員有空",
        one: "1 人忙碌",
        several: "多人忙碌",
        chosen: "已選時段",
      },
      ko: {
        label: "가능한 시간",
        free: "모두 가능",
        one: "1명 불가",
        several: "2명 이상 불가",
        chosen: "선택한 시간",
      },
      fr: {
        label: "Disponibilités",
        free: "Tous disponibles",
        one: "1 personne indisponible",
        several: "Plusieurs indisponibles",
        chosen: "Créneau choisi",
      },
      en: {
        label: "Availability",
        free: "Everyone free",
        one: "One person busy",
        several: "Several busy",
        chosen: "Selected time",
      },
    },
    { label, free: freeText, one: oneText, several: severalText },
  );
  const { timeZone, waits } = useTimeZone(givenZone);
  const spans = useMemo(
    () => days.map((day) => spanOf(day, from, to, timeZone)),
    [days, from, to, timeZone],
  );
  const plane = useRef<HTMLDivElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLSpanElement>(null);
  const drew = useRef(false);
  const [holds, setHolds] = useState(false);
  const hours = Array.from({ length: to - from }, (_, index) => from + index);
  const isLoading = people.some(({ loading }) => loading === true);
  const names = new Map(people.map(({ id, name }) => [id, name]));
  const column =
    value === undefined
      ? -1
      : spans.findIndex(
          ({ start, end }) => value.start >= start && value.start < end,
        );
  const day = spans[column];
  const missing = value === undefined ? [] : missingAt(people, value);
  const isWritable = onValueChange !== undefined;

  // The column and the time under a pointer.
  const under = (x: number, y: number) => {
    const box = plane.current?.getBoundingClientRect();
    if (box === undefined || box.width === 0) return undefined;
    const isBackwards =
      plane.current !== null &&
      getComputedStyle(plane.current).direction === "rtl";
    const across = isBackwards ? box.right - x : x - box.left;
    const at = Math.min(
      spans.length - 1,
      Math.max(0, Math.floor((across / box.width) * spans.length)),
    );
    const span = spans[at];
    if (span === undefined) return undefined;
    const share = Math.min(1, Math.max(0, (y - box.top) / box.height));
    return { at, span, time: span.start + share * (span.end - span.start) };
  };
  // A press means the slot it falls in, and the time begins there.
  const pressedAt = (x: number, y: number) => {
    const place = under(x, y);
    return place === undefined
      ? undefined
      : {
          ...place,
          range: placedIn(
            place.span,
            place.time - (slotMinutes * minuteMs) / 2,
            minutes * minuteMs,
          ),
        };
  };
  const take = (range: TimeRange | undefined) => {
    if (
      range !== undefined &&
      (range.start !== value?.start || range.end !== value.end)
    )
      onValueChange?.(range);
  };
  const hint = (event: PointerEvent) => {
    const sign = ghost.current;
    if (sign === null || event.pointerType !== "mouse") return;
    const place = pressedAt(event.clientX, event.clientY);
    if (place === undefined) return;
    sign.dataset["shown"] = "";
    sign.style.setProperty("--column", String(place.at));
    for (const [name, each] of Object.entries(placeOf(place.range, place.span)))
      sign.style.setProperty(name, String(each));
  };
  const draw = (event: PointerEvent<HTMLDivElement>) => {
    drew.current = false;
    if (event.button !== 0 || event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    const begun = under(clientX, clientY);
    if (begun === undefined) return;
    followPointer(event, {
      cursor: "ns-resize",
      draw: (x, y) => {
        if (!drew.current && Math.hypot(x, y) < 6) return;
        drew.current = true;
        const now = under(clientX, clientY + y);
        if (now !== undefined) take(drawnIn(begun.span, begun.time, now.time));
      },
      drop: () => undefined,
    });
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (event.button !== 0 || value === undefined || day === undefined) return;
    const length = value.end - value.start;
    const { clientX } = event;
    const box = event.currentTarget.getBoundingClientRect();
    setHolds(true);
    followPointer(event, {
      cursor: "grabbing",
      draw: (x, y) => {
        const place = under(clientX + x, box.top + y);
        if (place !== undefined) take(placedIn(place.span, place.time, length));
      },
      drop: () => setHolds(false),
    });
  };
  const firstFree = () =>
    proposals[0] ??
    spans.flatMap((span) =>
      commonTimes(people, span, minutes).map(({ start }) =>
        placedIn(span, start, minutes * minuteMs),
      ),
    )[0] ??
    (spans[0] && placedIn(spans[0], spans[0].start, minutes * minuteMs));
  const step = (event: KeyboardEvent) => {
    const steps: Readonly<Record<string, readonly [number, number]>> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      PageUp: [0, -4],
      PageDown: [0, 4],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const by = steps[event.key];
    if (by === undefined && event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (value === undefined || day === undefined) return take(firstFree());
    if (by === undefined) return;
    const next = spans[column + by[0]];
    if (next === undefined) return;
    take(
      placedIn(
        next,
        next.start + (value.start - day.start) + by[1] * slotMinutes * minuteMs,
        value.end - value.start,
      ),
    );
  };

  // On a phone only some of the days are in view, and the chosen one is among them.
  useEffect(() => {
    const view = lane.current?.closest<HTMLElement>(".ui-scroll-area__lane");
    const width = plane.current?.offsetWidth ?? 0;
    if (!view || column < 0 || holds || view.scrollWidth <= view.clientWidth)
      return;
    const wide = width / spans.length;
    const [left, right] = [column * wide, (column + 1) * wide];
    const isSeen =
      left >= view.scrollLeft - 1 &&
      right <= view.scrollLeft + view.clientWidth + 1;
    if (!isSeen)
      view.scrollTo({
        left: Math.max(0, left - (view.clientWidth - wide) / 2),
        behavior: still() ? "instant" : "smooth",
      });
  }, [column, holds, spans.length]);

  const whose = (ids: readonly string[]) =>
    listNames(
      ids.map((id) => names.get(id) ?? ""),
      locale,
    );
  const without =
    missing.length === 0 ? "" : textIn(missingWords, locale)(whose(missing));
  const said =
    value === undefined || day === undefined
      ? ""
      : `${formatDate(value.start, locale, { weekday: true, timeZone })} ${formatClock(value.start, locale, timeZone)}–${formatClock(value.end, locale, timeZone)}, ${without || text.free}`;
  return (
    <div
      role="group"
      aria-label={text.label}
      {...rest}
      className={classes("ui-availability ui-chrome", className)}
      data-loading={isLoading || undefined}
      aria-busy={isLoading || undefined}
      style={
        {
          ...style,
          "--days": spans.length,
          "--hours": to - from,
        } as CSSProperties
      }
    >
      <div className="ui-availability__week ui-local-time" data-waits={waits}>
        <div className="ui-availability__hours ui-tabular" aria-hidden>
          {hours.map((hour) => (
            <span key={hour}>{formatDigits(hour, locale, 2)}:00</span>
          ))}
        </div>
        <ScrollArea
          horizontal
          wheelSideways={wheelSideways}
          className="ui-availability__scroll"
          viewportClassName="ui-availability__view"
          viewportRef={lane}
        >
          <div className="ui-availability__heads" aria-hidden>
            {days.map((each) => {
              const date = momentOf(each, timeZone);
              return (
                <span key={each} className="ui-availability__head">
                  <span>{weekdayName(date.weekday, locale)}</span>{" "}
                  <strong className="ui-tabular">
                    {formatDigits(date.day, locale)}
                  </strong>
                </span>
              );
            })}
          </div>
          <div
            ref={plane}
            className="ui-availability__plane ui-touch"
            data-writable={isWritable || undefined}
            onPointerDown={isWritable ? draw : undefined}
            onPointerMove={isWritable ? hint : undefined}
            onPointerLeave={() => {
              if (ghost.current !== null) delete ghost.current.dataset["shown"];
            }}
            onClick={
              isWritable
                ? (event) => {
                    if (!drew.current)
                      take(pressedAt(event.clientX, event.clientY)?.range);
                  }
                : undefined
            }
          >
            {spans.map((span) => (
              <DayColumn
                key={span.start}
                span={span}
                people={people}
                names={names}
                minutes={minutes}
                loading={isLoading}
                proposals={proposals}
              />
            ))}
            {isWritable && (
              <span
                ref={ghost}
                className="ui-availability__ghost"
                aria-hidden
              />
            )}
            {(isWritable || day !== undefined) && (
              <WholeWords words={without}>
                <div
                  className="ui-availability__chosen"
                  role={isWritable ? "slider" : undefined}
                  aria-label={isWritable ? text.chosen : undefined}
                  aria-orientation={isWritable ? "vertical" : undefined}
                  aria-valuemin={isWritable ? from * 60 : undefined}
                  aria-valuemax={isWritable ? to * 60 : undefined}
                  aria-valuenow={
                    isWritable
                      ? from * 60 +
                        (value === undefined || day === undefined
                          ? 0
                          : (value.start - day.start) / minuteMs)
                      : undefined
                  }
                  aria-valuetext={isWritable ? said : undefined}
                  tabIndex={isWritable ? 0 : undefined}
                  data-empty={day === undefined || undefined}
                  data-missing={missing.length > 0 || undefined}
                  data-held={holds || undefined}
                  style={
                    day === undefined || value === undefined
                      ? undefined
                      : ({
                          "--column": column,
                          ...placeOf(value, day),
                        } as CSSProperties)
                  }
                  onPointerDown={isWritable ? move : undefined}
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={isWritable ? step : undefined}
                >
                  {value !== undefined && day !== undefined && (
                    <>
                      <span className="ui-availability__time ui-tabular">
                        {formatClock(value.start, locale, timeZone)}–
                        {formatClock(value.end, locale, timeZone)}
                      </span>
                      {without !== "" && (
                        <span className="ui-availability__words">
                          {without}
                        </span>
                      )}
                    </>
                  )}
                </div>
              </WholeWords>
            )}
          </div>
        </ScrollArea>
        {zone !== undefined && (
          <div className="ui-availability__zone ui-tabular" aria-hidden>
            <span className="ui-availability__zone-name">{zone.label}</span>
            {hours.map((hour) => {
              const there = hourElsewhere(hour, zone.offset);
              const isNight = isNightHour(there);
              const begins =
                isNight &&
                (hour === from ||
                  !isNightHour(hourElsewhere(hour - 1, zone.offset)));
              return (
                <span
                  key={hour}
                  className="ui-availability__there"
                  data-night={isNight || undefined}
                >
                  {begins ? (
                    <Icon icon={Moon} size={12} />
                  ) : (
                    formatClock(
                      new Date(2027, 0, 1, 0, there * 60).getTime(),
                      locale,
                    )
                  )}
                </span>
              );
            })}
          </div>
        )}
      </div>
      <div className="ui-availability__legend" aria-hidden>
        <span data-kind="free">{text.free}</span>
        <span data-kind="one">{text.one}</span>
        <span data-kind="several">{text.several}</span>
      </div>
    </div>
  );
}

const isCut = (block: Element | null) => {
  const words = block?.querySelector(".ui-availability__words");
  return (
    !!words &&
    (words.scrollHeight > words.clientHeight + 1 ||
      words.scrollWidth > words.clientWidth)
  );
};

// Says in a tooltip what a block is too low to show whole.
function WholeWords({
  words,
  children,
}: {
  readonly words: string;
  readonly children: ReactElement<Record<string, unknown>>;
}) {
  const block = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <TooltipRoot
      open={open}
      onOpenChange={(next) => setOpen(next && isCut(block.current))}
    >
      <TooltipTrigger
        ref={block}
        render={children}
        onKeyUp={({ key }) => {
          if (key !== "Escape") setOpen(isCut(block.current));
        }}
      />
      <TooltipContent>{words}</TooltipContent>
    </TooltipRoot>
  );
}

// Many of them stand in a week, so the tooltip comes only to a name the pointer finds cut.
function NamedBusy({
  name,
  away,
  style,
}: {
  readonly name: string;
  readonly away: boolean;
  readonly style: CSSProperties;
}) {
  const [needsHint, setNeedsHint] = useState(false);
  return (
    <span
      className="ui-availability__busy"
      data-named
      style={style}
      onPointerEnter={(event) => setNeedsHint(isCut(event.currentTarget))}
    >
      <span className="ui-availability__who">
        {away && <Icon icon={Moon} size={12} className="ui-line-sign" />}
        <span className="ui-availability__words">{name}</span>
      </span>
      {needsHint && (
        <Tooltip label={name}>
          <span className="ui-availability__hint" />
        </Tooltip>
      )}
    </span>
  );
}

interface DayColumnProps {
  readonly span: TimeRange;
  readonly people: readonly AvailabilityPerson[];
  readonly names: ReadonlyMap<string, string>;
  readonly minutes: number;
  readonly loading: boolean;
  readonly proposals: readonly TimeRange[];
}

function DayColumn({
  span,
  people,
  names,
  minutes,
  loading,
  proposals,
}: DayColumnProps) {
  const within = ({ start, end }: TimeRange): TimeRange | undefined => {
    const cut = {
      start: Math.max(start, span.start),
      end: Math.min(end, span.end),
    };
    return cut.start < cut.end ? cut : undefined;
  };
  const stretches = useMemo(() => stretchesOf(people, span), [people, span]);
  const away = new Set(
    people.flatMap(({ id, busy }) =>
      busy
        .filter((time) => time.away === true && within(time) !== undefined)
        .map(({ start, end }) => `${id} ${start} ${end}`),
    ),
  );
  const isAway = (id: string, { start, end }: TimeRange) =>
    [...away].some((each) => {
      const [who, first, last] = each.split(" ");
      return who === id && Number(first) <= start && Number(last) >= end;
    });
  return (
    <div className="ui-availability__day" aria-hidden>
      {people.flatMap(({ id, busy, loading: waits }) =>
        waits === true
          ? []
          : busy.flatMap((time) => {
              const cut = within(time);
              return cut === undefined ? (
                []
              ) : (
                <span
                  key={`${id} ${time.start}`}
                  className="ui-availability__sheet"
                  style={placeOf(cut, span)}
                />
              );
            }),
      )}
      {stretches.map((stretch) => {
        const { start, end, missing } = stretch;
        const length = (end - start) / minuteMs;
        const [only] = missing;
        if (missing.length === 0)
          return loading ? null : (
            <span
              key={`free ${start}`}
              className="ui-availability__open"
              data-short={length < minutes || undefined}
              style={placeOf(stretch, span)}
            />
          );
        const key = `${start} ${missing.length}`;
        const name = only === undefined ? undefined : names.get(only);
        if (
          missing.length > 1 ||
          only === undefined ||
          name === undefined ||
          length < namedFromMinutes
        )
          return (
            <span
              key={key}
              className="ui-availability__busy"
              data-several={missing.length > 1 || undefined}
              style={placeOf(stretch, span)}
            />
          );
        return (
          <NamedBusy
            key={key}
            name={name}
            away={isAway(only, stretch)}
            style={placeOf(stretch, span)}
          />
        );
      })}
      {!loading &&
        proposals.map((proposal) => {
          const cut = within(proposal);
          return cut === undefined ? null : (
            <span
              key={proposal.start}
              className="ui-availability__proposal"
              style={placeOf(cut, span)}
            />
          );
        })}
    </div>
  );
}
