"use client";

import {
  CircleCheckBig,
  type LucideIcon,
  Package,
  PackageOpen,
  Undo2,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import {
  dayOf,
  isoOf,
  type DayRange,
  parseIso,
} from "@/registry/mochi/ui/calendar-days";
import { Card, CardTitle } from "@/registry/mochi/ui/card";
import { LineChart, Sparkline } from "@/registry/mochi/ui/chart";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { DatePicker } from "@/registry/mochi/ui/date-picker";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import {
  List,
  ListItem,
  listLeaveMs,
  ListRow,
  ListText,
} from "@/registry/mochi/ui/list";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { Page } from "@/registry/mochi/ui/page";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { StatChange } from "@/registry/mochi/ui/stat-change";
import { StatGroup, StatTile } from "@/registry/mochi/ui/stat-tile";
import { TextMorph } from "@/registry/mochi/ui/text-morph";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const lastDay = "2026-12-18";

const timeOf = (iso: string) => {
  const { year, month, day } = parseIso(iso) ?? dayOf(new Date());
  return new Date(year, month, day);
};

const movedBy = (iso: string, days: number) => {
  const date = timeOf(iso);
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
};

const daysUntil = ({ from, to }: DayRange) =>
  Math.round((timeOf(to).getTime() - timeOf(from).getTime()) / 86_400_000) + 1;

const latest = (days: number): DayRange => ({
  from: movedBy(lastDay, 1 - days),
  to: lastDay,
});

interface DayFigures {
  readonly date: Date;
  readonly orders: number;
  readonly sales: number;
  readonly returns: number;
}

function figuresOf(range: DayRange): readonly DayFigures[] {
  return Array.from({ length: daysUntil(range) }, (_, index) => {
    const date = timeOf(movedBy(range.from, index));
    const day = Math.round(date.getTime() / 86_400_000);
    const chance = (salt: number) =>
      Math.abs(Math.sin(day * 12.9898 + salt * 78.233) * 43758.5453) % 1;
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const season = 1 + Math.max(0, day - 20_700) / 260;
    const orders = Math.round(
      (11 + chance(1) * 3 + (isWeekend ? 3 : 0)) * season,
    );
    return {
      date,
      orders,
      sales: Math.round(orders * (45 + chance(2) * 5)),
      returns: chance(3) > 0.62 ? 1 : 0,
    };
  });
}

const sumOf = (
  days: readonly DayFigures[],
  key: keyof Omit<DayFigures, "date">,
) => days.reduce((sum, day) => sum + day[key], 0);

function addedUp(days: readonly DayFigures[]) {
  let sum = 0;
  return days.map(({ sales }) => (sum += sales));
}

function pointsOf(days: readonly DayFigures[], size: number) {
  return Array.from({ length: Math.ceil(days.length / size) }, (_, index) =>
    sumOf(days.slice(index * size, (index + 1) * size), "sales"),
  );
}

interface FiguresProps {
  // undefined while they load.
  readonly days: readonly DayFigures[] | undefined;
  readonly earlier: readonly DayFigures[];
}

function Figures({ days, earlier }: FiguresProps) {
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = (amount: number) =>
    formatMoney(Math.round(amount) * 1, {
      currency: "USD",
      locale,
      short: true,
    });
  const totalsOf = (all: readonly DayFigures[]) => {
    const orders = sumOf(all, "orders");
    const sales = sumOf(all, "sales");
    return {
      sales,
      orders,
      returns: sumOf(all, "returns"),
    };
  };
  const now = totalsOf(days ?? earlier);
  const then = totalsOf(earlier);
  const tile = (
    key: keyof typeof now,
    label: string,
    write: (value: number) => string,
    better?: "up" | "down",
  ) => (
    <StatTile
      label={label}
      primary={key === "sales"}
      style={key === "sales" && isPhone ? { gridColumn: "1 / -1" } : undefined}
      value={
        days === undefined ? undefined : <TextMorph text={write(now[key])} />
      }
      change={
        <StatChange
          value={then[key] === 0 ? 0 : now[key] / then[key] - 1}
          better={better}
          format={{ style: "percent", maximumFractionDigits: 0 }}
          note={isPhone && key !== "sales" ? undefined : "vs. before"}
        />
      }
    />
  );
  const count = (value: number) => value.toLocaleString(locale);
  return (
    <StatGroup
      style={
        isPhone
          ? { gridAutoFlow: "row", gridTemplateColumns: "repeat(2, 1fr)" }
          : // A figure of eight digits needs more room than a count.
            { gridTemplateColumns: "1.4fr 1fr 1fr" }
      }
    >
      {tile("sales", "Sales", money, "up")}
      {tile("orders", "Orders", count, "up")}
      {tile("returns", "Returns", count, "down")}
    </StatGroup>
  );
}

interface Task {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly title: string;
  readonly text: string;
  readonly action: string;
}

interface TaskRowProps {
  readonly task: Task;
  // The first of them has the main button of the page.
  readonly isNext: boolean;
  readonly onDone: () => void;
}

function TaskRow({ task, isNext, onDone }: TaskRowProps) {
  const { state, run } = useFeedback();
  const [isLeaving, setIsLeaving] = useState(false);
  return (
    <ListItem leaving={isLeaving}>
      <ListRow render={<div />}>
        <Icon icon={task.icon} sign />
        <ListText
          title={task.title}
          description={task.text}
          status={
            <FeedbackButton
              tone={isNext ? "primary" : "secondary"}
              size="compact"
              feedback={state}
              onClick={() =>
                void run(async () => {
                  await new Promise((resolve) => {
                    window.setTimeout(resolve, 1000);
                  });
                  window.setTimeout(() => setIsLeaving(true), 900);
                  window.setTimeout(onDone, 900 + listLeaveMs);
                })
              }
            >
              {task.action}
            </FeedbackButton>
          }
        />
      </ListRow>
    </ListItem>
  );
}

function NeedsYou() {
  const locale = useUiLocale();
  const [done, setDone] = useState<readonly string[]>([]);
  const refund = formatMoney(48 * 1, {
    currency: "USD",
    locale,
    short: true,
  });
  const tasks: readonly Task[] = [
    {
      id: "refund",
      icon: Undo2,
      title: `Return from ${"Lena Fischer"}`,
      text: "The blue bowl arrived cracked",
      action: `Refund ${refund}`,
    },
    {
      id: "parcel",
      icon: Package,
      title: "Parcel stuck for 4 days",
      text: "Order 2841, at customs",
      action: "Ask the carrier",
    },
    {
      id: "stock",
      icon: PackageOpen,
      title: "3 stone cups left",
      text: "9 sold last week",
      action: "Order 40 more",
    },
  ];
  const open = tasks.filter(({ id }) => !done.includes(id));
  return (
    <Card>
      <CardTitle>Needs you</CardTitle>
      <ContentTransition value={open.length === 0}>
        {open.length === 0 ? (
          <EmptyState icon={CircleCheckBig} title="Nothing is waiting" />
        ) : (
          <List style={{ marginInline: "calc(var(--space-6) * -1)" }}>
            {open.map((task, index) => (
              <TaskRow
                key={task.id}
                task={task}
                isNext={index === 0}
                onDone={() => setDone((now) => [...now, task.id])}
              />
            ))}
          </List>
        )}
      </ContentTransition>
    </Card>
  );
}

function Ware({ kind }: { readonly kind: "bowl" | "cup" | "plate" }) {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden>
      <rect width="40" height="40" rx="9" fill="#efe6d6" />
      {kind === "bowl" && (
        <>
          <path
            fill="#5f7f9c"
            d="M7 17h26a13 12 0 0 1-9 12h-8a13 12 0 0 1-9-12Z"
          />
          <path fill="#466481" d="M16 29h8v3h-8Z" />
        </>
      )}
      {kind === "cup" && (
        <>
          <path fill="#9a8f80" d="M12 11h16l-1.5 20h-13Z" />
          <path fill="#7d7264" d="M12 11h16l-.4 5H12.4Z" />
        </>
      )}
      {kind === "plate" && (
        <>
          <ellipse cx="20" cy="21" rx="15" ry="8" fill="#c98a5e" />
          <ellipse cx="20" cy="20" rx="9" ry="4.4" fill="#e0b08a" />
        </>
      )}
    </svg>
  );
}

interface SellerProps {
  readonly picture: ReactNode;
  readonly name: string;
  readonly share: number;
  readonly days: readonly DayFigures[];
}

function Seller({ picture, name, share, days }: SellerProps) {
  const locale = useUiLocale();
  const size = Math.max(1, Math.round(days.length / 10));
  const sold = pointsOf(days, size).map((sales, index) =>
    Math.round((sales / 48) * (share + Math.sin(index * share * 60) * 0.05)),
  );
  const total = sold.reduce((sum, each) => sum + each, 0);
  return (
    <ListItem>
      <ListRow render={<div />}>
        {picture}
        <ListText
          title={name}
          description={
            <TextMorph text={`${total.toLocaleString(locale)} sold`} />
          }
        />
        <Sparkline
          data={sold}
          label={`Sales of ${name}`}
          style={{ flex: "none", width: 96 }}
        />
      </ListRow>
    </ListItem>
  );
}

export function Overview() {
  const isPhone = useNarrow(600);
  const [range, setRange] = useState(() => latest(30));
  const length = daysUntil(range);
  const days = figuresOf(range);
  const earlier = figuresOf({
    from: movedBy(range.from, -length),
    to: movedBy(range.from, -1),
  });
  const before = addedUp(earlier);
  const preset =
    range.to === lastDay && [7, 30, 90].includes(length)
      ? String(length)
      : undefined;
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-12) 0 var(--space-12) var(--space-8)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "var(--group-gap)",
              }}
            >
              <h2
                style={{
                  flex: isPhone ? "1 0 100%" : 1,
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: "var(--text-page)",
                  lineHeight: "var(--leading-page)",
                }}
              >
                Overview
              </h2>
              <SegmentedControl
                label="Period"
                options={[
                  { value: "7", label: "7 days" },
                  { value: "30", label: "30 days" },
                  { value: "90", label: "90 days" },
                ]}
                value={preset}
                onValueChange={(next) => setRange(latest(Number(next)))}
                fill={isPhone}
                style={{ width: isPhone ? "100%" : undefined }}
              />
              <DatePicker
                label="Dates"
                mode="range"
                clearable={false}
                max={lastDay}
                value={range}
                onValueChange={setRange}
                style={{ width: isPhone ? "100%" : 232 }}
              />
            </div>
            <Card>
              <Figures days={days} earlier={earlier} />
            </Card>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isPhone
                  ? "minmax(0, 1fr)"
                  : "minmax(0, 1fr) 304px",
                alignItems: "start",
                gap: "var(--space-8)",
              }}
            >
              <div style={{ ...column, order: isPhone ? 1 : 0 }}>
                <Card>
                  <CardTitle>Cumulative sales</CardTitle>
                  <LineChart
                    height={208}
                    xKey="date"
                    xFormat={{ month: "short", day: "numeric" }}
                    valueFormat={{
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    }}
                    config={{
                      now: { label: "This period" },
                      before: { label: "Prior period" },
                    }}
                    data={addedUp(days).map((sales, index) => ({
                      date: days[index]?.date,
                      now: sales * 1,
                      before: (before[index] ?? 0) * 1,
                    }))}
                  />
                </Card>
                <Card>
                  <CardTitle>Best sellers</CardTitle>
                  <List style={{ marginInline: "calc(var(--space-6) * -1)" }}>
                    <Seller
                      picture={<Ware kind="cup" />}
                      name="Stone cup"
                      share={0.42}
                      days={days}
                    />
                    <Seller
                      picture={<Ware kind="bowl" />}
                      name="Blue bowl"
                      share={0.31}
                      days={days}
                    />
                    <Seller
                      picture={<Ware kind="plate" />}
                      name="Wide plate"
                      share={0.18}
                      days={days}
                    />
                  </List>
                </Card>
              </div>
              <NeedsYou />
            </div>
          </main>
        </ScrollArea>
      </Page>
    </div>
  );
}
