"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { useAnnouncement } from "./announcement";
import { Card, CardHeader } from "./card";
import { List, ListItem, ListRow, ListText } from "./list";
import { classes } from "./part";
import { Skeleton } from "./skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";
import { useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./skeleton-shape.css";

export interface SkeletonGroupProps extends ComponentProps<"div"> {
  /** The status message announced once by screen readers when the skeleton appears. */
  readonly label?: string;
}

// Around all skeletons of one view: they are announced once, and one light passes over all of them.
export function SkeletonGroup({
  label,
  className,
  children,
  ref,
  ...rest
}: SkeletonGroupProps) {
  const text = useUiText(
    {
      ja: { label: "読み込んでいます" },
      zh: { label: "正在加载" },
      "zh-Hant": { label: "正在載入" },
      ko: { label: "불러오는 중" },
      fr: { label: "Chargement" },
      en: { label: "Loading" },
    },
    { label },
  );
  const group = useRef<HTMLDivElement>(null);
  const { region, announce } = useAnnouncement();
  useEffect(() => announce(text.label), [announce, text.label]);
  // Whenever a bar has come, its light keeps the time of the page, so it runs in step with every other one.
  useLayoutEffect(() => {
    for (const light of group.current?.getAnimations({ subtree: true }) ?? [])
      if (
        light instanceof CSSAnimation &&
        light.playState === "running" &&
        light.animationName === "ui-skeleton-shimmer"
      )
        light.startTime = 0;
  }, []);
  return (
    <>
      <div
        {...rest}
        ref={useJoinedRef(group, ref)}
        aria-busy
        className={classes("ui-skeleton-group", className)}
      >
        {children}
      </div>
      {region}
    </>
  );
}

export interface SkeletonShapeProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** The UI pattern to approximate: lines of `text`, a list `row`, a `table`, a `card`, or a `chart`. */
  readonly shape: "text" | "row" | "table" | "card" | "chart";
  /** The number of repeated elements: lines in text or a card, rows in a list or table, or bars in a chart. */
  readonly count?: number;
  /** Column widths for a table skeleton; `auto` distributes remaining space. */
  readonly columns?: readonly string[];
  /** The chart skeleton height, in pixels. */
  readonly height?: number;
}

const numbers = (count: number) =>
  Array.from({ length: count }, (_, index) => index);

// No two neighbours are equally long, and it is the same at every visit.
const share = (index: number, from: number, to: number) =>
  from + ((index * 37 + 11) % 100) * ((to - from) / 100);

function Lines({ count }: { readonly count: number }) {
  return numbers(count).map((line) => (
    <Skeleton
      key={line}
      height={12}
      line="var(--leading-body)"
      width={
        count > 1 && line === count - 1 ? "62%" : `${share(line, 90, 100)}%`
      }
    />
  ));
}

function Rows({ count }: { readonly count: number }) {
  return (
    <List>
      {numbers(count).map((row) => (
        <ListItem key={row}>
          <ListRow render={<div />}>
            <Skeleton width={36} height={36} radius="button" />
            <ListText
              title={
                <Skeleton
                  height={12}
                  line="var(--leading-body)"
                  width={`${share(row, 32, 56)}%`}
                />
              }
              description={
                <Skeleton
                  line="var(--leading-label)"
                  width={`${share(row + 1, 18, 34)}%`}
                />
              }
            />
          </ListRow>
        </ListItem>
      ))}
    </List>
  );
}

interface CellsProps {
  readonly count: number;
  readonly columns: readonly string[];
}

function Cells({ count, columns }: CellsProps) {
  return (
    <Table fixed>
      <colgroup>
        {columns.map((width, column) => (
          <col key={column} style={{ width }} />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow>
          {columns.map((_, column) => (
            <TableHead key={column}>
              <Skeleton width={48} />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {numbers(count).map((row) => (
          <TableRow key={row}>
            {columns.map((_, column) => (
              <TableCell key={column}>
                <Skeleton
                  height={12}
                  width={`${share(row * columns.length + column, 36, 76)}%`}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function Bars({ count }: { readonly count: number }) {
  return numbers(count).map((bar) => (
    <span key={bar} className="ui-skeleton-shape__column">
      <Skeleton
        className="ui-skeleton-shape__bar"
        radius="tag"
        style={
          {
            height: `${share(bar, 36, 100)}%`,
            "--skeleton-bar": "100%",
          } as CSSProperties
        }
      />
      <Skeleton width="60%" line="var(--leading-label)" />
    </span>
  ));
}

const usual = { text: 3, row: 3, table: 4, card: 2, chart: 6 } as const;

// The outline of content on its way, exactly as high as the real part.
export function SkeletonShape({
  shape,
  count = usual[shape],
  columns = ["auto", "auto", "auto"],
  height = 132,
  className,
  style,
  ...rest
}: SkeletonShapeProps) {
  const drawn: Readonly<Record<typeof shape, () => ReactNode>> = {
    text: () => <Lines count={count} />,
    row: () => <Rows count={count} />,
    table: () => <Cells count={count} columns={columns} />,
    card: () => (
      <Card render={<div />} outlined>
        <CardHeader render={<div />}>
          <Skeleton width="44%" height={16} line="var(--leading-title)" />
        </CardHeader>
        <div>
          <Lines count={count} />
        </div>
      </Card>
    ),
    chart: () => <Bars count={count} />,
  };
  return (
    <div
      aria-hidden
      inert
      {...rest}
      className={classes(
        "ui-skeleton-shape",
        `ui-skeleton-shape--${shape}`,
        className,
      )}
      style={shape === "chart" ? { height, ...style } : style}
    >
      {drawn[shape]()}
    </div>
  );
}
