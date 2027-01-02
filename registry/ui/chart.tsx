"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  arcOf,
  type ChartLook,
  departureOf,
  heightOf,
  mixLooks,
  nameStep,
  pathsOf,
  percent,
  type Reading,
  spansOf,
  ticksOf,
} from "./chart-shape";
import { useLastPlace, useReading } from "./chart-reading";
import { ContentTransition } from "./content-transition";
import { still } from "./glide";
import { classes } from "./part";
import { tokenMs } from "./presence";
import { SkeletonGroup, SkeletonShape } from "./skeleton-shape";
import { TextMorph } from "./text-morph";
import { watchSize } from "./together";
import type { TimeZone } from "./time-zone";
import { type UiTexts, useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import { useJoinedRef } from "./use-joined-ref";
import "./chart.css";

const texts: UiTexts<"chart" | "empty" | "total" | "share" | "trend"> = {
  ja: {
    chart: "チャート",
    empty: "データがありません",
    total: "合計",
    share: "内訳",
    trend: "{first}から{last}、最高{high}、最低{low}",
  },
  zh: {
    chart: "图表",
    empty: "暂无数据",
    total: "合计",
    share: "占比",
    trend: "从 {first} 到 {last}，最高 {high}，最低 {low}",
  },
  "zh-Hant": {
    chart: "圖表",
    empty: "尚無資料",
    total: "總計",
    share: "佔比",
    trend: "從 {first} 到 {last}，最高 {high}，最低 {low}",
  },
  ko: {
    chart: "차트",
    empty: "데이터 없음",
    total: "합계",
    share: "비중",
    trend: "{first}에서 {last}까지, 최고 {high}, 최저 {low}",
  },
  fr: {
    chart: "Graphique",
    empty: "Aucune donnée",
    total: "Total",
    share: "Répartition",
    trend: "De {first} à {last}, maximum {high}, minimum {low}",
  },
  en: {
    chart: "Chart",
    empty: "No data",
    total: "Total",
    share: "Breakdown",
    trend: "{first} to {last}, high {high}, low {low}",
  },
};

export type ChartValue = string | number | Date | null | undefined;
export type ChartDatum = Readonly<Record<string, ChartValue>>;

// The series by their keys in the data, in the order in which they are drawn and named.
export type ChartConfig = Readonly<
  Record<string, { readonly label: string; readonly color?: string }>
>;

export type ChartNumberFormat =
  Intl.NumberFormatOptions | ((value: number) => string);
export type ChartNameFormat =
  Intl.DateTimeFormatOptions | ((value: ChartValue) => string);

interface Series {
  readonly key: string;
  readonly label: string;
  readonly style: CSSProperties;
  readonly mark: number;
}

const markCount = 5;

const styleOf = (index: number, color: string | undefined) =>
  ({
    "--chart-color": color ?? `var(--color-series-${(index % markCount) + 1})`,
  }) as CSSProperties;

const seriesOf = (config: ChartConfig): readonly Series[] =>
  Object.entries(config).map(([key, { label, color }], index) => ({
    key,
    label,
    style: styleOf(index, color),
    mark: index % markCount,
  }));

const readingOf = (value: ChartValue): Reading =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

const keyOf = (value: ChartValue) =>
  value instanceof Date ? value.toISOString() : String(value ?? "");

function numberWriter(
  locale: string,
  format: ChartNumberFormat | undefined,
  short = false,
): (value: number) => string {
  if (typeof format === "function") return format;
  const options: Intl.NumberFormatOptions = short
    ? {
        ...format,
        notation: "compact",
        minimumFractionDigits: 0,
        maximumFractionDigits: 1,
      }
    : { ...format };
  const numbers = new Intl.NumberFormat(locale, options);
  return (value) => numbers.format(value);
}

function nameWriter(
  locale: string,
  format: ChartNameFormat | undefined,
  timeZone: TimeZone,
): (value: ChartValue) => string {
  if (typeof format === "function") return format;
  const dates = new Intl.DateTimeFormat(locale, {
    timeZone,
    ...(format ?? { month: "short", day: "numeric" }),
  });
  return (value) =>
    value instanceof Date ? dates.format(value) : String(value ?? "");
}

// Goes from what is seen to the next look, also when that changes on the way.
function useLook<Target extends Element>(
  root: RefObject<Target | null>,
  look: ChartLook,
  fromGround: boolean,
  draw: (root: Target, look: ChartLook) => void,
) {
  const seen = useRef<ChartLook>(undefined);
  const said = JSON.stringify(look);
  const latest = useRef({ look, draw });
  useLayoutEffect(() => {
    latest.current = { look, draw };
  });
  useLayoutEffect(() => {
    const own = root.current;
    const { look: next } = latest.current;
    const before = seen.current;
    seen.current = next;
    if (
      own === null ||
      before === undefined ||
      before.points.length === 0 ||
      next.points.length === 0 ||
      still()
    )
      return undefined;
    const from = departureOf(before, next, fromGround);
    const length = tokenMs("--duration-gentle", own.ownerDocument);
    const show = (share: number) => {
      seen.current = mixLooks(from, next, 1 - (1 - share) ** 3);
      latest.current.draw(own, seen.current);
    };
    show(0);
    let start: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      start ??= now;
      const share = Math.min((now - start) / length, 1);
      show(share);
      if (share < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [said, root, fromGround]);
}

// Each series has a mark of its own, so nobody has to tell two of them by their colours.
const marks = [
  "M6 1.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 1 1 0-9Z",
  "M3 2h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z",
  "M6 .6L11.4 6L6 11.4L.6 6Z",
  "M6 1.2L11.2 10.4H.8Z",
  "M4.3 1h3.4v3.3H11v3.4H7.7V11H4.3V7.7H1V4.3h3.3Z",
] as const;

const Mark = ({ index }: { readonly index: number }) => (
  <svg aria-hidden className="ui-chart__mark" viewBox="0 0 12 12">
    <path d={marks[index]} />
  </svg>
);

interface SignProps {
  readonly form: Form;
  readonly series: Series;
}

// How a series looks in the chart, in small: the grain of its bars or the mark on its line.
const Sign = ({ form, series: { style, mark } }: SignProps) =>
  form === "bar" ? (
    <span
      aria-hidden
      className="ui-chart__swatch"
      data-grain={mark}
      style={style}
    />
  ) : (
    <span aria-hidden className="ui-chart__sign" style={style}>
      <Mark index={mark} />
    </span>
  );

type Form = "bar" | "line" | "area";

export interface ChartProps extends Omit<ComponentProps<"figure">, "children"> {
  /** Data points to plot, each an object containing `xKey` and the series keys from `config`. */
  readonly data: readonly ChartDatum[];
  /** Metadata keyed by series name in `data`, defining each display label and custom color. */
  readonly config: ChartConfig;
  /** Property key for horizontal axis labels or dates, formatted automatically in the page locale. */
  readonly xKey: string;
  /** Accessible summary of what the chart displays. Read by screen readers. */
  readonly label?: string;
  /** Chart height, in pixels. */
  readonly height?: number;
  /** Stacks the series. Use it for parts of a whole. */
  readonly stacked?: boolean;
  /** Formats numeric values using `Intl.NumberFormat` options (such as currency) or a custom formatter function. */
  readonly valueFormat?: ChartNumberFormat;
  /** Formats horizontal axis labels and dates using `Intl.DateTimeFormat` options or a custom formatter function. */
  readonly xFormat?: ChartNameFormat;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
  /** Toggles the series legend. By default, the legend appears automatically when two or more series exist. */
  readonly legend?: boolean;
  /** Shows tick labels and values along the horizontal and vertical axes. */
  readonly axes?: boolean;
  /** Explicit `[low, high]` scale bounds. Defaults to fitting the data range. */
  readonly domain?: readonly [low: number, high: number];
  /** Shows a chart skeleton while data is loading. */
  readonly loading?: boolean;
  /** Fallback content rendered when `data` is empty, such as an `EmptyState`. */
  readonly empty?: ReactNode;
  /** Overrides the default text for the empty data message. */
  readonly emptyLabel?: string;
}

function lookOf(
  { data, xKey, stacked = false, domain }: ChartProps,
  series: readonly Series[],
  form: Form,
): { readonly look: ChartLook; readonly ticks: readonly number[] } {
  const rows = data.map((datum) =>
    series.map(({ key }) => readingOf(datum[key])),
  );
  const ends = rows.flatMap((values) =>
    spansOf(values, stacked).flatMap(({ from, to }, index) =>
      values[index] === null
        ? []
        : form === "line" && !stacked
          ? [to]
          : [from, to],
    ),
  );
  const [low, high] = domain ?? [
    ends.length === 0 ? 0 : Math.min(...ends),
    ends.length === 0 ? 1 : Math.max(...ends),
  ];
  // A line may leave out the zero, but only where that shows something: what hardly changes stays calm.
  const fromZero =
    form !== "line" || data.length === 1 || (low >= 0 && low < high * 0.6);
  const ticks = ticksOf(fromZero ? Math.min(low, 0) : low, high);
  const count = data.length;
  const keys = new Map<string, number>();
  return {
    ticks,
    look: {
      low: domain?.[0] ?? ticks[0] ?? 0,
      high: domain?.[1] ?? ticks.at(-1) ?? 1,
      points: rows.map((values, index) => {
        const name = keyOf(data[index]?.[xKey]);
        const again = keys.get(name) ?? 0;
        keys.set(name, again + 1);
        return {
          key: again === 0 ? name : `${name} ${again}`,
          x:
            form === "bar" || count === 1
              ? (index + 0.5) / count
              : index / (count - 1),
          values,
        };
      }),
    },
  };
}

const slotShare = 0.68;

function barStyle(
  look: ChartLook,
  point: number,
  series: number,
  stacked: boolean,
): CSSProperties {
  const { x = 0, values = [] } = look.points[point] ?? {};
  const { from, to } = spansOf(values, stacked)[series] ?? { from: 0, to: 0 };
  const slot = slotShare / look.points.length;
  const width = stacked ? slot : slot / values.length;
  const left = x - slot / 2 + (stacked ? 0 : series * width);
  const [foot, head] = [Math.min(from, to), Math.max(from, to)];
  return {
    left: percent(left),
    width: percent(width),
    bottom: heightOf(foot, look),
    height: percent((head - foot) / (look.high - look.low)),
  };
}

const markPlace = (
  look: ChartLook,
  point: number,
  series: number,
  stacked: boolean,
): CSSProperties => {
  const { x = 0, values = [] } = look.points[point] ?? {};
  return {
    left: percent(x),
    bottom: heightOf(spansOf(values, stacked)[series]?.to ?? 0, look),
  };
};

const place = (element: HTMLElement, style: CSSProperties) =>
  Object.assign(element.style, style);

function drawChart(root: HTMLElement, look: ChartLook, stacked: boolean) {
  for (const element of root.querySelectorAll<HTMLElement>("[data-tick]")) {
    const bottom = heightOf(Number(element.dataset["tick"]), look);
    const share = Number.parseFloat(bottom);
    place(element, {
      bottom,
      visibility: share < -0.5 || share > 100.5 ? "hidden" : "visible",
    });
  }
  for (const element of root.querySelectorAll<HTMLElement>("[data-point]")) {
    const point = Number(element.dataset["point"]);
    const series = Number(element.dataset["series"]);
    place(
      element,
      element.dataset["bar"] === undefined
        ? markPlace(look, point, series, stacked)
        : barStyle(look, point, series, stacked),
    );
  }
  for (const path of root.querySelectorAll<SVGPathElement>("path[data-line]")) {
    const { line, area } = pathsOf(look, Number(path.dataset["line"]), stacked);
    path.setAttribute("d", path.dataset["area"] === undefined ? line : area);
  }
}

const drawStacked = (root: HTMLElement, look: ChartLook) =>
  drawChart(root, look, true);
const drawBeside = (root: HTMLElement, look: ChartLook) =>
  drawChart(root, look, false);

const mostNames = 8;

// Names stand as close as they can without touching, and the last one always has its place.
function useNameStep(
  names: RefObject<HTMLElement | null>,
  count: number,
  widest: string,
  toTheEdge: boolean,
): number {
  const [step, setStep] = useState(() => Math.ceil(count / mostNames) || 1);
  useLayoutEffect(() => {
    const row = names.current;
    const sizer = row?.querySelector("[data-sizer]");
    if (!row || !sizer) return undefined;
    const size = watchSize(() => {
      const room = row.clientWidth;
      const width = sizer.getBoundingClientRect().width;
      return () => {
        if (room > 0) setStep(nameStep(count, room, width, toTheEdge));
        return undefined;
      };
    });
    size.observe(row);
    size.observe(sizer);
    return size.disconnect;
  }, [names, count, widest, toTheEdge]);
  return step;
}

const longest = (words: readonly string[]) =>
  words.reduce((best, word) => (word.length > best.length ? word : best), "");

function Chart(props: ChartProps & { readonly form: Form }) {
  const {
    form,
    data,
    config,
    xKey,
    label,
    height = 240,
    stacked = false,
    valueFormat,
    xFormat,
    timeZone: givenZone,
    legend,
    axes = true,
    domain: _domain,
    loading,
    empty,
    emptyLabel,
    className,
    style,
    ...rest
  } = props;
  const text = useUiText(texts, { chart: label, empty: emptyLabel });
  const locale = useUiLocale();
  const series = seriesOf(config);
  const { look, ticks } = lookOf(props, series, form);
  const write = numberWriter(locale, valueFormat);
  const writeShort = numberWriter(locale, valueFormat, true);
  const { timeZone, waits } = useTimeZone(
    typeof xFormat === "object" ? (xFormat.timeZone ?? givenZone) : givenZone,
  );
  const namesWait = waits && data.some((datum) => datum[xKey] instanceof Date);
  const writeName = nameWriter(locale, xFormat, timeZone);
  const names = data.map((datum) => writeName(datum[xKey]));
  const frame = useRef<HTMLDivElement>(null);
  const nameRow = useRef<HTMLDivElement>(null);
  const count = data.length;
  const { at, reading } = useReading(count, (share) =>
    form === "bar"
      ? Math.floor(share * count)
      : Math.round(share * (count - 1)),
  );
  const widest = longest(names);
  const step = useNameStep(nameRow, count, widest, form !== "bar");
  useLook(frame, look, form === "bar", stacked ? drawStacked : drawBeside);

  const isEmpty = !look.points.some(({ values }) =>
    values.some((value) => value !== null),
  );
  const spoken = (index: number) =>
    [
      names[index],
      ...series.flatMap(({ key, label: name }) => {
        const value = readingOf(data[index]?.[key]);
        return value === null ? [] : [`${name} ${write(value)}`];
      }),
    ].join(", ");

  const markStep = Math.ceil(count / mostNames);
  const marked = look.points.flatMap((_, index) =>
    count === 1 || (series.length > 1 && (count - 1 - index) % markStep === 0)
      ? [index]
      : [],
  );
  const chart = (
    <div className="ui-chart__body">
      {(legend ?? series.length > 1) && (
        <ul aria-hidden className="ui-chart__legend ui-chrome">
          {series.map((each) => (
            <li key={each.key} className="ui-chart__name">
              <Sign form={form} series={each} />
              {each.label}
            </li>
          ))}
        </ul>
      )}
      <div
        ref={frame}
        className="ui-chart__frame"
        data-axes={axes || undefined}
        style={{ height }}
      >
        {axes && (
          <div aria-hidden className="ui-chart__scale ui-chrome">
            {!isEmpty &&
              ticks.map((tick) => (
                <span
                  key={tick}
                  data-tick={tick}
                  style={{ bottom: heightOf(tick, look) }}
                >
                  {writeShort(tick)}
                </span>
              ))}
          </div>
        )}
        <div
          className="ui-chart__plot ui-touch"
          {...(!isEmpty && {
            "aria-label": text.chart,
            ...reading(spoken),
          })}
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              className="ui-chart__rule"
              data-tick={tick}
              data-zero={tick === 0 || undefined}
              style={{ bottom: heightOf(tick, look) }}
            />
          ))}
          {isEmpty ? (
            <div className="ui-chart__empty">
              <div>{empty ?? text.empty}</div>
            </div>
          ) : (
            <>
              <Cursor form={form} look={look} at={at} />
              {form === "bar" ? (
                <Bars look={look} series={series} stacked={stacked} at={at} />
              ) : (
                <Lines
                  form={form}
                  look={look}
                  series={series}
                  stacked={stacked}
                />
              )}
              {form !== "bar" &&
                marked.flatMap((point) =>
                  series.map(
                    ({ key, style: colour, mark }, index) =>
                      look.points[point]?.values[index] !== null && (
                        <span
                          key={`${look.points[point]?.key} ${key}`}
                          className="ui-chart__point"
                          data-point={point}
                          data-series={index}
                          style={{
                            ...colour,
                            ...markPlace(look, point, index, stacked),
                          }}
                        >
                          <Mark index={mark} />
                          {count === 1 && (
                            <span className="ui-chart__alone">
                              {write(look.points[0]?.values[index] ?? 0)}
                            </span>
                          )}
                        </span>
                      ),
                  ),
                )}
              <Tip
                form={form}
                look={look}
                series={series}
                stacked={stacked}
                at={at}
                names={names}
                widest={widest}
                write={write}
                total={text.total}
              />
            </>
          )}
        </div>
        {axes && (
          <div
            ref={nameRow}
            aria-hidden
            className="ui-chart__names ui-chrome ui-local-time"
            data-waits={namesWait || undefined}
          >
            <span data-sizer className="ui-chart__sizer">
              {widest}
            </span>
            {look.points.map(
              ({ key, x }, index) =>
                (count - 1 - index) % step === 0 && (
                  <span
                    key={key}
                    className="ui-chart__tick"
                    data-end={
                      form === "bar" || count === 1
                        ? undefined
                        : index === 0
                          ? "start"
                          : index === count - 1
                            ? "end"
                            : undefined
                    }
                    data-active={index === at || undefined}
                    style={{ left: percent(x) }}
                  >
                    {names[index]}
                  </span>
                ),
            )}
          </div>
        )}
      </div>
      <div
        className="ui-spoken ui-local-time"
        data-waits={namesWait || undefined}
      >
        <table>
          <caption>{text.chart}</caption>
          <thead>
            <tr>
              <td />
              {series.map(({ key, label: name }) => (
                <th key={key} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {look.points.map(({ key, values }, index) => (
              <tr key={key}>
                <th scope="row">{names[index]}</th>
                {values.map((value, each) => (
                  <td key={series[each]?.key}>
                    {value === null ? "" : write(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  return (
    <figure
      aria-label={text.chart}
      className={classes("ui-chart", className)}
      style={style}
      {...rest}
    >
      {loading === undefined ? (
        chart
      ) : (
        <ContentTransition
          value="chart"
          loading={loading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="chart" height={height} />
            </SkeletonGroup>
          }
        >
          {chart}
        </ContentTransition>
      )}
    </figure>
  );
}

interface DrawnProps {
  readonly look: ChartLook;
  readonly series: readonly Series[];
  readonly stacked: boolean;
}

function Bars({
  look,
  series,
  stacked,
  at,
}: DrawnProps & { readonly at: number | undefined }) {
  return look.points.map(({ key, values }, point) =>
    series.map(
      ({ key: name, style, mark }, index) =>
        values[index] !== null && (
          <span
            key={`${key} ${name}`}
            className="ui-chart__bar"
            data-bar
            data-point={point}
            data-series={index}
            data-grain={mark}
            data-below={(values[index] ?? 0) < 0 || undefined}
            data-stacked={stacked || undefined}
            data-aside={(at !== undefined && at !== point) || undefined}
            style={{ ...style, ...barStyle(look, point, index, stacked) }}
          />
        ),
    ),
  );
}

function Lines({
  form,
  look,
  series,
  stacked,
}: DrawnProps & { readonly form: Form }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      className="ui-chart__lines"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {series.map(({ key, style }, index) => {
        const { line, area } = pathsOf(look, index, stacked);
        const ground = `${id}-${index}`;
        return (
          <g key={key} style={style}>
            {form === "area" && (
              <>
                <linearGradient id={ground} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" className="ui-chart__ground-top" />
                  <stop
                    offset="1"
                    className={
                      stacked ? "ui-chart__ground-top" : "ui-chart__ground-foot"
                    }
                  />
                </linearGradient>
                <path
                  data-line={index}
                  data-area
                  d={area}
                  fill={`url(#${ground})`}
                />
              </>
            )}
            <path
              data-line={index}
              className="ui-chart__stroke"
              vectorEffect="non-scaling-stroke"
              d={line}
            />
          </g>
        );
      })}
    </svg>
  );
}

interface CursorProps {
  readonly form: Form;
  readonly look: ChartLook;
  readonly at: number | undefined;
}

function Cursor({ form, look, at }: CursorProps) {
  const count = look.points.length;
  const [index, rail] = useLastPlace(at, count);
  return (
    <div
      ref={rail}
      aria-hidden
      className="ui-chart__rail"
      data-shown={at !== undefined || undefined}
      style={{ translate: percent(look.points[index]?.x ?? 0) }}
    >
      <span
        className="ui-chart__cursor"
        data-form={form}
        style={form === "bar" ? { width: percent(1 / count) } : undefined}
      />
    </div>
  );
}

interface TipProps extends CursorProps, DrawnProps {
  readonly names: readonly string[];
  readonly widest: string;
  readonly write: (value: number) => string;
  readonly total: string;
}

function Tip({
  form,
  look,
  series,
  stacked,
  at,
  names,
  widest,
  write,
  total,
}: TipProps) {
  const [index, rail] = useLastPlace(at, look.points.length);
  const { x = 0, values = [] } = look.points[index] ?? {};
  const all = look.points.flatMap((point) => [
    ...point.values.map((value) => write(value ?? 0)),
    ...(stacked ? [write(sumOf(point.values))] : []),
  ]);
  const room = { minWidth: `${longest(all).length * 0.62}em` };
  return (
    <div
      ref={rail}
      aria-hidden
      className="ui-chart__rail ui-chart__rail--tip"
      data-shown={at !== undefined || undefined}
      style={{ translate: percent(x) }}
    >
      {form !== "bar" &&
        series.map(({ key, style, mark }, each) => (
          <span
            key={key}
            className="ui-chart__level"
            data-missing={values[each] === null || undefined}
            style={{
              ...style,
              translate: `0 -${heightOf(spansOf(values, stacked)[each]?.to ?? 0, look)}`,
            }}
          >
            <span className="ui-chart__hit">
              <Mark index={mark} />
            </span>
          </span>
        ))}
      <div
        className="ui-chart__tip ui-chrome"
        data-before={x > 0.5 || undefined}
      >
        <div className="ui-chart__tip-name">
          <TextMorph text={names[index] ?? ""} inPlace />
          <span className="ui-chart__sizer">{widest}</span>
        </div>
        {series.map((each, place) => {
          const value = values[place];
          return (
            <div key={each.key} className="ui-chart__tip-row">
              <Sign form={form} series={each} />
              <span>{each.label}</span>
              <strong style={room}>
                <TextMorph
                  text={typeof value === "number" ? write(value) : "–"}
                  inPlace
                />
              </strong>
            </div>
          );
        })}
        {stacked && (
          <div className="ui-chart__tip-row" data-total>
            <span>{total}</span>
            <strong style={room}>
              <TextMorph text={write(sumOf(values))} inPlace />
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}

const sumOf = (values: readonly Reading[]) =>
  values.reduce<number>((sum, value) => sum + (value ?? 0), 0);

export type BarChartProps = ChartProps;
export type LineChartProps = ChartProps;
export type AreaChartProps = ChartProps;

// Amounts beside each other, or on each other with `stacked`.
export const BarChart = (props: BarChartProps) => (
  <Chart {...props} form="bar" />
);

// How values change over time.
export const LineChart = (props: LineChartProps) => (
  <Chart {...props} form="line" />
);

// The same with the amount below the line, or, `stacked`, how a whole and its parts change.
export const AreaChart = (props: AreaChartProps) => (
  <Chart {...props} form="area" />
);

export interface PieChartProps extends Omit<
  ComponentProps<"figure">,
  "children"
> {
  /** Slice records, each containing the properties named by `dataKey` and `nameKey`. */
  readonly data: readonly ChartDatum[];
  /** Display labels and colors mapped by `nameKey` value. Defaults to using the raw `nameKey` value as the label. */
  readonly config?: ChartConfig;
  /** Property key reading each slice's numeric value from `data`. */
  readonly dataKey: string;
  /** Property key reading each slice's category identifier from `data`. */
  readonly nameKey: string;
  /** Accessible summary of what the chart displays. Read by screen readers. */
  readonly label?: string;
  /** Outer diameter of the donut ring, in pixels. */
  readonly size?: number;
  /** Formats numeric values using `Intl.NumberFormat` options (such as currency) or a custom formatter function. */
  readonly valueFormat?: ChartNumberFormat;
  /** Overrides the default text for the center label shown above the total when no slice is hovered. */
  readonly totalLabel?: string;
  /** Shows a ring skeleton while data is loading. */
  readonly loading?: boolean;
  /** Fallback content rendered when `data` is empty, such as an `EmptyState`. */
  readonly empty?: ReactNode;
  /** Overrides the default text for the empty data message. */
  readonly emptyLabel?: string;
}

const ring = { outer: 98, inner: 66 };

function slicesOf(look: ChartLook) {
  const amounts = look.points.map(({ values }) => Math.max(values[0] ?? 0, 0));
  const whole = sumOf(amounts) || 1;
  let end = 0;
  return amounts.map((amount) => {
    const from = end;
    end += amount / whole;
    return { from, to: end };
  });
}

function drawPie(root: SVGSVGElement, look: ChartLook) {
  const slices = slicesOf(look);
  for (const path of root.querySelectorAll<SVGPathElement>("[data-slice]")) {
    const { from, to } = slices[Number(path.dataset["slice"])] ?? {
      from: 0,
      to: 0,
    };
    path.setAttribute("d", arcOf(from, to, ring.outer, ring.inner));
  }
}

// Shares of a whole, each with its name, amount and percentage beside the ring.
export function PieChart({
  data,
  config = {},
  dataKey,
  nameKey,
  label,
  size = 184,
  valueFormat,
  totalLabel,
  loading,
  empty,
  emptyLabel,
  className,
  ...rest
}: PieChartProps) {
  const text = useUiText(texts, {
    share: label,
    total: totalLabel,
    empty: emptyLabel,
  });
  const locale = useUiLocale();
  const id = useId();
  const pie = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<number>();
  const write = numberWriter(locale, valueFormat);
  const writeShare = (share: number) =>
    share.toLocaleString(locale, {
      style: "percent",
      maximumFractionDigits: share > 0 && share < 0.01 ? 1 : 0,
    });
  const look: ChartLook = {
    low: 0,
    high: 1,
    points: data.map((datum) => ({
      key: keyOf(datum[nameKey]),
      x: 0,
      values: [readingOf(datum[dataKey]) ?? 0],
    })),
  };
  useLook(pie, look, true, drawPie);
  const slices = slicesOf(look);
  const total = sumOf(look.points.map(({ values }) => values[0] ?? 0));
  const isEmpty = total <= 0;
  const parts = look.points.map(({ key, values }, index) => ({
    key,
    amount: values[0] ?? 0,
    share: (values[0] ?? 0) / (total || 1),
    series: {
      key,
      label: config[key]?.label ?? key,
      style: styleOf(index, config[key]?.color),
      mark: index % markCount,
    },
  }));
  const shown = active === undefined ? undefined : parts[active];
  const chart = (
    <div className="ui-pie">
      <div className="ui-pie__ring" style={{ width: size }}>
        <svg ref={pie} aria-hidden viewBox="0 0 200 200">
          <Grains id={id} />
          {isEmpty ? (
            <path
              className="ui-pie__none"
              d={arcOf(0, 1, ring.outer, ring.inner)}
            />
          ) : (
            parts.map(({ key, series: { style, mark } }, index) => (
              <g
                key={key}
                className="ui-pie__slice"
                data-aside={
                  (active !== undefined && active !== index) || undefined
                }
                style={style}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(undefined)}
              >
                <path
                  data-slice={index}
                  d={arcOf(
                    slices[index]?.from ?? 0,
                    slices[index]?.to ?? 0,
                    ring.outer,
                    ring.inner,
                  )}
                />
                {mark > 0 && (
                  <path
                    data-slice={index}
                    fill={`url(#${id}-${mark})`}
                    d={arcOf(
                      slices[index]?.from ?? 0,
                      slices[index]?.to ?? 0,
                      ring.outer,
                      ring.inner,
                    )}
                  />
                )}
              </g>
            ))
          )}
        </svg>
        <div aria-hidden className="ui-pie__middle">
          {isEmpty ? (
            (empty ?? text.empty)
          ) : (
            <>
              <strong>
                <TextMorph text={write(shown?.amount ?? total)} inPlace />
              </strong>
              <TextMorph text={shown?.series.label ?? text.total} inPlace />
            </>
          )}
        </div>
      </div>
      {!isEmpty && (
        <ul className="ui-pie__parts">
          {parts.map(({ key, amount, share, series }, index) => (
            <li
              key={key}
              className="ui-pie__part"
              data-aside={
                (active !== undefined && active !== index) || undefined
              }
              onPointerEnter={() => setActive(index)}
              onPointerLeave={() => setActive(undefined)}
            >
              <Sign form="bar" series={series} />
              <span>{series.label}</span>
              <span className="ui-pie__amount">{write(amount)}</span>
              <strong>{writeShare(share)}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  return (
    <figure
      aria-label={text.share}
      className={classes("ui-chart", className)}
      {...rest}
    >
      {loading === undefined ? (
        chart
      ) : (
        <ContentTransition
          value="chart"
          loading={loading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="chart" height={size} />
            </SkeletonGroup>
          }
        >
          {chart}
        </ContentTransition>
      )}
    </figure>
  );
}

// The same grains as those of the bars, for shapes that a sheet cannot fill.
const Grains = ({ id }: { readonly id: string }) => (
  <defs>
    <pattern
      id={`${id}-1`}
      width="7"
      height="7"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(45)"
    >
      <path className="ui-pie__grain" d="M0 0h3v7h-3Z" />
    </pattern>
    <pattern id={`${id}-2`} width="8" height="8" patternUnits="userSpaceOnUse">
      <circle className="ui-pie__grain" cx="4" cy="4" r="1.8" />
    </pattern>
    <pattern id={`${id}-3`} width="7" height="7" patternUnits="userSpaceOnUse">
      <path className="ui-pie__grain" d="M0 0h7v3h-7Z" />
    </pattern>
    <pattern
      id={`${id}-4`}
      width="7"
      height="7"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(-45)"
    >
      <path className="ui-pie__grain" d="M0 0h1.6v7h-1.6Z" />
    </pattern>
  </defs>
);

export interface SparklineProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** Ordered values from oldest to newest; `null` renders a break in the series. */
  readonly data: readonly (number | null)[];
  /** Visual style: `line` for trends, `area` to emphasize volume, or `bar` for discrete values. */
  readonly form?: Form;
  /** Accessible name for the metric; screen readers announce it followed by the first, last, min, and max values. */
  readonly label?: string;
  /** Formats screen-reader numeric values using `Intl.NumberFormat` options or a custom function. */
  readonly valueFormat?: ChartNumberFormat;
}

// A trend as large as a word, for a tile or a row. It takes the colour of the text around it on a gold ground.
export function Sparkline({
  data,
  form = "line",
  label,
  valueFormat,
  className,
  ref,
  ...rest
}: SparklineProps) {
  const locale = useUiLocale();
  const text = useUiText(texts);
  const write = numberWriter(locale, valueFormat);
  const values = data.filter((value) => value !== null);
  const [least, most] = [Math.min(...values), Math.max(...values)];
  const flat = most === least;
  const low = form === "bar" ? Math.min(least, 0) : flat ? least - 1 : least;
  const series: readonly Series[] = [
    { key: "value", label: "", style: {}, mark: 0 },
  ];
  const root = useRef<HTMLSpanElement>(null);
  const look: ChartLook = {
    low: values.length === 0 ? 0 : low,
    high:
      values.length === 0 ? 1 : flat && form !== "bar" ? most + 1 : most || 1,
    points: data.map((value, index) => ({
      key: String(index),
      x:
        form === "bar" || data.length === 1
          ? (index + 0.5) / data.length
          : index / (data.length - 1),
      values: [value],
    })),
  };
  useLook(root, look, form === "bar", drawBeside);
  const last = data.length - 1;
  const spoken = text.trend
    .replace("{first}", write(values[0] ?? 0))
    .replace("{last}", write(values.at(-1) ?? 0))
    .replace("{high}", write(most))
    .replace("{low}", write(least));
  return (
    <span
      ref={useJoinedRef(root, ref)}
      role="img"
      aria-label={[label, values.length === 0 ? text.empty : spoken]
        .filter(Boolean)
        .join(": ")}
      className={classes("ui-sparkline", className)}
      {...rest}
    >
      {values.length > 0 && (
        <span className="ui-sparkline__plot">
          {form === "bar" ? (
            <Bars look={look} series={series} stacked={false} at={undefined} />
          ) : (
            <Lines form={form} look={look} series={series} stacked={false} />
          )}
          {form !== "bar" && data[last] !== null && (
            <span
              className="ui-chart__point"
              data-point={last}
              data-series={0}
              style={markPlace(look, last, 0, false)}
            >
              <Mark index={0} />
            </span>
          )}
        </span>
      )}
    </span>
  );
}
