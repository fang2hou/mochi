"use client";

import {
  type ComponentProps,
  type ReactNode,
  useLayoutEffect,
  useState,
} from "react";
import { useReading } from "./chart-reading";
import { daysThatFit } from "./chart-shape";
import { parseIso } from "./calendar-days";
import { classes } from "./part";
import type { StateTone } from "./state-sign";
import { formatDate } from "./time-format";
import { watchSize } from "./together";
import { TooltipContent, TooltipRoot } from "./tooltip";
import { useUiLocale, useUiText } from "./ui-text";
import "./state-sign.css";
import "./state-strip.css";

const texts = {
  ja: { none: "データなし" },
  zh: { none: "无数据" },
  "zh-Hant": { none: "無資料" },
  ko: { none: "데이터 없음" },
  fr: { none: "Aucune donnée" },
  en: { none: "No data" },
};

export interface StripDay {
  // Written "2026-12-07".
  readonly day: string;
  // A key of `config`; null where nothing is known.
  readonly state: string | null;
  // More about this day, such as how long something was down.
  readonly note?: ReactNode;
}

// Each state with its name and its tone. The bar of a warning is higher than that of a day without trouble, and that of
// a danger is the highest.
export type StripConfig = Readonly<
  Record<string, { readonly label: string; readonly tone: StateTone }>
>;

export interface StateStripProps extends Omit<
  ComponentProps<"figure">,
  "children"
> {
  /** Daily status entries ordered oldest to newest. Truncates from the oldest end when space is tight. */
  readonly data: readonly StripDay[];
  /** Display names and tones keyed by the status identifiers used in `data`. */
  readonly config: StripConfig;
  /** The accessible name describing what the daily strip tracks. */
  readonly label: string;
  /** Overrides the default text for a day with no recorded state. */
  readonly noneLabel?: string;
}

function useDaysInView(count: number) {
  const [strip, setStrip] = useState<HTMLElement | null>(null);
  const [fitting, setFitting] = useState(count);
  useLayoutEffect(() => {
    if (strip === null) return undefined;
    const measure = () => {
      if (strip.clientWidth > 0)
        setFitting(daysThatFit(count, strip.clientWidth));
    };
    measure();
    const size = watchSize(() => {
      measure();
      return undefined;
    });
    size.observe(strip);
    return size.disconnect;
  }, [strip, count]);
  return [strip, setStrip, Math.min(fitting, count)] as const;
}

export function StateStrip({
  data,
  config,
  label,
  noneLabel,
  className,
  ...rest
}: StateStripProps) {
  const locale = useUiLocale();
  const text = useUiText(texts, { none: noneLabel });
  const [strip, setStrip, inView] = useDaysInView(data.length);
  const days = data.slice(data.length - inView);
  const { at, reading } = useReading(inView, (share) =>
    Math.floor(share * inView),
  );
  // What fades out still says the day it stood at.
  const [index, setIndex] = useState(0);
  if (at !== undefined && at !== index) setIndex(at);
  const nameOf = ({ day }: StripDay) => {
    const {
      year,
      month,
      day: date,
    } = parseIso(day) ?? { year: 0, month: 0, day: 1 };
    return formatDate(new Date(year, month, date).getTime(), locale);
  };
  const stateOf = ({ state }: StripDay) =>
    (state === null ? undefined : config[state]) ?? {
      label: text.none,
      tone: undefined,
    };
  const wordsOf = (each: StripDay) =>
    [nameOf(each), stateOf(each).label, each.note]
      .filter((word) => typeof word === "string")
      .join(", ");
  const read = days[index];
  const [first, last] = [days[0], days.at(-1)];
  if (first === undefined || last === undefined) return null;
  return (
    <figure
      aria-label={label}
      className={classes("ui-state-strip", className)}
      {...rest}
    >
      <div
        ref={setStrip}
        className="ui-state-strip__days ui-touch"
        aria-label={label}
        {...reading((place) => wordsOf(days[place] ?? last))}
      >
        {days.map((each, place) => (
          <span
            key={each.day}
            className={classes(
              "ui-state-strip__day",
              `ui-state--${stateOf(each).tone ?? "neutral"}`,
            )}
            data-tone={stateOf(each).tone ?? "none"}
            data-aside={(at !== undefined && at !== place) || undefined}
          />
        ))}
      </div>
      {read !== undefined && (
        <TooltipRoot open={at !== undefined}>
          <TooltipContent side="top" anchor={strip?.children[index]}>
            <span className="ui-state-strip__read">
              <strong>{nameOf(read)}</strong>
              <span>{stateOf(read).label}</span>
              {read.note !== undefined && <span>{read.note}</span>}
            </span>
          </TooltipContent>
        </TooltipRoot>
      )}
      <div className="ui-state-strip__ends" aria-hidden>
        <span>{nameOf(first)}</span>
        <span>{nameOf(last)}</span>
      </div>
      <div className="ui-spoken">
        <table>
          <caption>{label}</caption>
          <tbody>
            {data.map((each) => (
              <tr key={each.day}>
                <th scope="row">{nameOf(each)}</th>
                <td>{stateOf(each).label}</td>
                <td>{each.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
