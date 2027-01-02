"use client";

import { ChevronDown, type LucideIcon, TriangleAlert } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { tokenMs } from "./presence";
import { pressClass } from "./press";
import { TextMorph } from "./text-morph";
import { formatClock, formatDuration } from "./time-format";
import {
  gapsOf,
  minutesOf,
  movedStops,
  type TripGap,
  withLeaving,
} from "./trip-gaps";
import { useUiLocale } from "./ui-text";
import { useTimeZone, type ZoneInUse } from "./use-time-zone";
import "./trip-timeline.css";

export interface TripStop {
  // The same one after a change, so the stop is seen to move.
  readonly id: string;
  readonly icon: LucideIcon;
  readonly start: number;
  readonly end: number;
  readonly title: string;
  readonly note?: ReactNode;
  readonly price?: string;
  // What the trip is made for. At most one or two of them.
  readonly main?: boolean;
  // It goes on past the start or the end of the day, such as a night at a hotel, so no time is said there.
  readonly opens?: "start" | "end";
  // In the gap before it when there is hardly any time left: what the agent says to that, and a way out.
  readonly warning?: ReactNode;
  // Opens in the place of the stop, such as `RadioTile`s.
  readonly children?: ReactNode;
}

export interface TripDay {
  readonly id: string;
  readonly label: string;
  // Where the day begins on the page. The room up to the first stop shows a later start.
  readonly start: number;
  readonly stops: readonly TripStop[];
}

export interface TripTimelineProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Itinerary days, each containing its scheduled stops and times. */
  readonly days: readonly TripDay[];
  /** The ID of the expanded stop, or `null` for none. Defaults to managing its open state internally. */
  readonly open?: string | null;
  /** Called with the ID of the newly expanded stop, or `null` when collapsed. */
  readonly onOpenChange?: (stop: string | null) => void;
  /** Threshold in minutes below which a transfer between two stops is flagged as tight. */
  readonly tightMinutes?: number;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
}

const gapWords: ByLanguage<
  Readonly<Record<TripGap["state"], (time: string) => string>>
> = {
  ja: {
    tight: (time) => `あと${time}しかありません`,
    short: (time) => `${time}の余裕`,
    free: (time) => `${time}の空き`,
    missed: (time) => `${time}遅れ`,
  },
  zh: {
    tight: (time) => `仅剩 ${time}`,
    short: (time) => `还有 ${time}`,
    free: (time) => `空闲 ${time}`,
    missed: (time) => `晚了 ${time}`,
  },
  "zh-Hant": {
    tight: (time) => `只剩 ${time}`,
    short: (time) => `還有 ${time}`,
    free: (time) => `空檔 ${time}`,
    missed: (time) => `晚了 ${time}`,
  },
  ko: {
    tight: (time) => `여유 ${time}뿐`,
    short: (time) => `여유 ${time}`,
    free: (time) => `빈 시간 ${time}`,
    missed: (time) => `${time} 부족`,
  },
  fr: {
    tight: (time) => `Seulement ${time} de marge`,
    short: (time) => `${time} de marge`,
    free: (time) => `${time} de libre`,
    missed: (time) => `Il manque ${time}`,
  },
  en: {
    tight: (time) => `Only ${time} to spare`,
    short: (time) => `${time} to spare`,
    free: (time) => `${time} free`,
    missed: (time) => `${time} too late`,
  },
};

const minuteMs = 60_000;
const movedMs = 1800;

const heightFor = (minutes: number) =>
  ({ "--trip-minutes": Math.max(0, minutes) }) as CSSProperties;

// What has gone is kept until it has closed.
function useLeaving<Item extends { readonly id: string }>(
  items: readonly Item[],
) {
  const [last, setLast] = useState(items);
  const [shown, setShown] = useState(items);
  if (items !== last) {
    setLast(items);
    setShown(withLeaving(shown, items));
  }
  const isLeaving = shown.length > items.length;
  useEffect(() => {
    if (!isLeaving) return undefined;
    const timer = window.setTimeout(
      () => setShown(last),
      tokenMs("--duration-gentle", document) + 40,
    );
    return () => window.clearTimeout(timer);
  }, [isLeaving, last]);
  const ids = new Set(items.map(({ id }) => id));
  return shown.map((item) => ({ item, leaving: !ids.has(item.id) }));
}

function useMoved(stops: readonly TripStop[]): ReadonlySet<string> {
  const before = useRef(stops);
  const [moved, setMoved] = useState<ReadonlySet<string>>(new Set());
  useLayoutEffect(() => {
    const next = movedStops(before.current, stops);
    before.current = stops;
    if (next.length > 0) setMoved(new Set(next));
  }, [stops]);
  useEffect(() => {
    if (moved.size === 0) return undefined;
    const timer = window.setTimeout(() => setMoved(new Set()), movedMs);
    return () => window.clearTimeout(timer);
  }, [moved]);
  return moved;
}

// A trip as one strand from the morning to the evening, long enough at each place to see how long it takes. Between two
// stops it is as wide as there is time, and pinched to a thread where there is hardly any.
export function TripTimeline({
  days,
  open,
  onOpenChange,
  tightMinutes = 15,
  timeZone,
  className,
  ...rest
}: TripTimelineProps) {
  const [own, setOwn] = useState<string | null>(null);
  const opened = open === undefined ? own : open;
  const shown = useLeaving(days);
  const zone = useTimeZone(timeZone);
  return (
    <div
      {...rest}
      className={classes("ui-trip-timeline", className)}
      data-days={days.length}
    >
      <div className="ui-trip-timeline__days">
        {shown.map(({ item, leaving }) => (
          <Day
            key={item.id}
            day={item}
            leaving={leaving}
            opened={opened}
            onOpen={(stop) => {
              setOwn(stop);
              onOpenChange?.(stop);
            }}
            tightMinutes={tightMinutes}
            zone={zone}
          />
        ))}
      </div>
    </div>
  );
}

interface DayProps {
  readonly day: TripDay;
  readonly leaving: boolean;
  readonly opened: string | null;
  readonly onOpen: (stop: string | null) => void;
  readonly tightMinutes: number;
  readonly zone: ZoneInUse;
}

function Day({ day, leaving, opened, onOpen, tightMinutes, zone }: DayProps) {
  const { stops } = day;
  const shown = useLeaving(stops);
  const moved = useMoved(stops);
  // Only what is added later opens, the plan itself stands there at once.
  const [initial] = useState(() => new Set(stops.map(({ id }) => id)));
  const gaps = new Map(
    gapsOf(stops, tightMinutes).map((gap) => [gap.before, gap]),
  );
  const [first] = stops;
  return (
    <section
      className="ui-trip-timeline__day"
      aria-label={day.label}
      data-leaving={leaving || undefined}
      inert={leaving}
    >
      <div className="ui-trip-timeline__inner">
        <div className="ui-trip-timeline__label ui-chrome" aria-hidden>
          {day.label}
        </div>
        <ol className="ui-trip-timeline__stops">
          <li
            className="ui-trip-timeline__lead"
            aria-hidden
            style={heightFor(
              first === undefined ? 0 : (first.start - day.start) / minuteMs,
            )}
          />
          {shown.map(({ item, leaving: goes }) => (
            <Stop
              key={item.id}
              stop={item}
              gap={goes ? undefined : gaps.get(item.id)}
              leaving={goes}
              added={!initial.has(item.id)}
              moved={moved.has(item.id)}
              // The next one begins as this one ends, and says so itself.
              endsQuietly={(goes ? shown.map((each) => each.item) : stops).some(
                ({ start }) => start === item.end,
              )}
              zone={zone}
              open={opened === item.id}
              onOpenChange={(next) => onOpen(next ? item.id : null)}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

interface StopProps {
  readonly stop: TripStop;
  readonly gap: TripGap | undefined;
  readonly leaving: boolean;
  readonly added: boolean;
  readonly moved: boolean;
  readonly endsQuietly: boolean;
  readonly zone: ZoneInUse;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

function Stop({
  stop,
  gap,
  leaving,
  added,
  moved,
  endsQuietly,
  zone: { timeZone, waits },
  open,
  onOpenChange,
}: StopProps) {
  const locale = useUiLocale();
  const { start, end, opens } = stop;
  const [hadGap] = useState(gap !== undefined && !added);
  const canOpen = stop.children !== undefined && stop.children !== null;
  const line = (
    <>
      <span className="ui-trip-timeline__lines ui-ink-box">
        <span className="ui-trip-timeline__title">
          <TextMorph text={stop.title} />
        </span>{" "}
        {stop.note !== undefined && (
          <span className="ui-trip-timeline__note">{stop.note}</span>
        )}
      </span>{" "}
      {stop.price !== undefined && (
        <span className="ui-trip-timeline__price">
          <TextMorph text={stop.price} />
        </span>
      )}
      {canOpen && (
        <span className="ui-trip-timeline__chevron">
          <Icon icon={ChevronDown} />
        </span>
      )}
    </>
  );
  return (
    <>
      {gap !== undefined && (
        <Gap gap={gap} added={!hadGap} warning={stop.warning} />
      )}
      <li
        className="ui-trip-timeline__row"
        data-added={added || undefined}
        data-leaving={leaving || undefined}
        inert={leaving}
      >
        <div
          className="ui-trip-timeline__stop"
          data-main={stop.main || undefined}
          data-moved={moved || undefined}
          data-opens={opens}
          style={heightFor(minutesOf(stop))}
        >
          <span
            // Anew once the zone is known, for the figures would run from one time to the other.
            key={String(waits)}
            className="ui-trip-timeline__time ui-tabular ui-local-time"
            data-waits={waits}
          >
            {opens !== "start" && (
              <TextMorph text={formatClock(start, locale, timeZone)} />
            )}
            {opens !== "end" && !endsQuietly && (
              <span className="ui-trip-timeline__end">
                <TextMorph text={formatClock(end, locale, timeZone)} />
              </span>
            )}
          </span>{" "}
          <span className="ui-trip-timeline__band" aria-hidden>
            <Icon icon={stop.icon} />
          </span>
          {canOpen ? (
            <Collapsible
              className="ui-trip-timeline__what"
              open={open}
              onOpenChange={onOpenChange}
            >
              <CollapsibleTrigger
                render={
                  <button
                    type="button"
                    className={`ui-trip-timeline__line ${pressClass}`}
                  />
                }
              >
                {line}
              </CollapsibleTrigger>
              <CollapsiblePanel>{stop.children}</CollapsiblePanel>
            </Collapsible>
          ) : (
            <div className="ui-trip-timeline__what">
              <div className="ui-trip-timeline__line">{line}</div>
            </div>
          )}
        </div>
      </li>
    </>
  );
}

interface GapProps {
  readonly gap: TripGap;
  readonly added: boolean;
  readonly warning: ReactNode;
}

function Gap({ gap, added, warning }: GapProps) {
  const locale = useUiLocale();
  const { minutes, pinch, state } = gap;
  const isTight = state === "tight" || state === "missed";
  const time = formatDuration(Math.abs(minutes) * minuteMs, locale);
  return (
    <li className="ui-trip-timeline__row" data-added={added || undefined}>
      <div
        className="ui-trip-timeline__gap"
        data-state={state}
        style={
          {
            ...heightFor(minutes),
            "--trip-pinch": pinch,
          } as CSSProperties
        }
      >
        <span className="ui-trip-timeline__strand" aria-hidden />
        <div
          className="ui-trip-timeline__spare"
          data-asking={(isTight && Boolean(warning)) || undefined}
        >
          <span className="ui-trip-timeline__left">
            {isTight && <Icon icon={TriangleAlert} size={14} />}
            <TextMorph text={textIn(gapWords, locale)[state](time)} />
          </span>
          {isTight && warning}
        </div>
      </div>
    </li>
  );
}
