import {
  CircleCheckBig,
  type LucideIcon,
  Package,
  PackageOpen,
  Store,
  Undo2,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  dayOf,
  isoOf,
  type DayRange,
  parseIso,
} from "../../registry/ui/calendar-days";
import { Card, CardTitle } from "../../registry/ui/card";
import { LineChart, Sparkline } from "../../registry/ui/chart";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DatePicker } from "../../registry/ui/date-picker";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner } from "../../registry/ui/error-banner";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  listLeaveMs,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { formatMoney } from "../../registry/ui/money-format";
import { Page } from "../../registry/ui/page";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { StatChange } from "../../registry/ui/stat-change";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import { TextMorph } from "../../registry/ui/text-morph";
import { useUiLocale } from "../../registry/ui/ui-text";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ダッシュボード", zh: "业务看板", en: "Dashboard" },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    exampleOverview: "店舗の状況をひと目で",
    exampleStates: "読み込み中、空、エラーの状態",
    title: "概要",
    period: "期間",
    days7: "7日間",
    days30: "30日間",
    days90: "90日間",
    dates: "日付",
    sales: "売上",
    orders: "注文",
    returns: "返品",
    since: "前期比",
    needsYou: "対応が必要",
    nothing: "対応待ちの項目はありません",
    refund: (name: string) => `${name}からの返品`,
    refundText: "青いボウルにひびが入って届いた",
    refundName: "レナ・フィッシャー",
    refundDo: (sum: string) => `${sum}を返金`,
    parcel: "荷物が4日間足止め",
    parcelText: "注文番号2841、通関手続き中",
    parcelDo: "配送業者に確認",
    stock: "石肌のカップが残り3点",
    stockText: "先週9点販売",
    stockDo: "40点を追加発注",
    addedUp: "累計売上",
    now: "今期",
    before: "前期",
    bestSellers: "売れ筋商品",
    bowl: "青いボウル",
    cup: "石肌のカップ",
    plate: "平皿",
    sold: (n: string) => `${n}点販売`,
    trend: (name: string) => `${name}の売上推移`,
    state: "表示状態",
    stateLoading: "読み込み中",
    stateEmpty: "空",
    stateFailed: "失敗",
    emptyTitle: "まだ注文がありません",
    emptyText: "最初の注文が入ると、ここに数値が表示されます。",
    copyLink: "店舗リンクをコピー",
    failedTitle: "データを読み込めませんでした",
    failedText: "注文の受付は通常どおり続いています。",
    tryAgain: "再試行",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    exampleOverview: "店铺经营概览",
    exampleStates: "加载中、空状态与加载失败",
    title: "概览",
    period: "时间范围",
    days7: "7 天",
    days30: "30 天",
    days90: "90 天",
    dates: "日期",
    sales: "销售额",
    orders: "订单",
    returns: "退货",
    since: "较上期",
    needsYou: "待你处理",
    nothing: "暂无待处理事项",
    refund: (name: string) => `${name}的退货`,
    refundText: "收到的青釉碗有裂纹",
    refundName: "莉娜·费舍尔",
    refundDo: (sum: string) => `退款 ${sum}`,
    parcel: "包裹滞留已 4 天",
    parcelText: "订单 2841，海关清关中",
    parcelDo: "联系承运商",
    stock: "粗陶杯仅剩 3 件",
    stockText: "上周售出 9 件",
    stockDo: "补货 40 件",
    addedUp: "累计销售额",
    now: "本期",
    before: "上期",
    bestSellers: "热销商品",
    bowl: "青釉碗",
    cup: "粗陶杯",
    plate: "大平盘",
    sold: (n: string) => `已售 ${n} 件`,
    trend: (name: string) => `${name}的销售趋势`,
    state: "页面状态",
    stateLoading: "加载中",
    stateEmpty: "空",
    stateFailed: "失败",
    emptyTitle: "还没有订单",
    emptyText: "收到第一笔订单后，这里就会显示经营数据。",
    copyLink: "复制店铺链接",
    failedTitle: "数据未能加载",
    failedText: "店铺仍在照常接收订单。",
    tryAgain: "重试",
    currency: "CNY",
    rate: 5,
  },
  en: {
    exampleOverview: "A shop at a glance",
    exampleStates: "Loading, empty, failed",
    title: "Overview",
    period: "Period",
    days7: "7 days",
    days30: "30 days",
    days90: "90 days",
    dates: "Dates",
    sales: "Sales",
    orders: "Orders",
    returns: "Returns",
    since: "vs. before",
    needsYou: "Needs you",
    nothing: "Nothing is waiting",
    refund: (name: string) => `Return from ${name}`,
    refundText: "The blue bowl arrived cracked",
    refundName: "Lena Fischer",
    refundDo: (sum: string) => `Refund ${sum}`,
    parcel: "Parcel stuck for 4 days",
    parcelText: "Order 2841, at customs",
    parcelDo: "Ask the carrier",
    stock: "3 stone cups left",
    stockText: "9 sold last week",
    stockDo: "Order 40 more",
    addedUp: "Cumulative sales",
    now: "This period",
    before: "Prior period",
    bestSellers: "Best sellers",
    bowl: "Blue bowl",
    cup: "Stone cup",
    plate: "Wide plate",
    sold: (n: string) => `${n} sold`,
    trend: (name: string) => `Sales of ${name}`,
    state: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateFailed: "Failed",
    emptyTitle: "No orders yet",
    emptyText: "Your numbers will appear after your first order.",
    copyLink: "Copy shop link",
    failedTitle: "Couldn't load your numbers",
    failedText: "Orders are still coming in as usual.",
    tryAgain: "Try again",
    currency: "USD",
    rate: 1,
  },
});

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

// Stands in for your server: the same day always has the same figures, more of them at the end of the week and before
// the holidays.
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

// Each day with all before it: the distance between two periods is seen at once.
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = (amount: number) =>
    formatMoney(Math.round(amount) * t.rate, {
      currency: t.currency,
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
          note={isPhone && key !== "sales" ? undefined : t.since}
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
      {tile("sales", t.sales, money, "up")}
      {tile("orders", t.orders, count, "up")}
      {tile("returns", t.returns, count, "down")}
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  const [done, setDone] = useState<readonly string[]>([]);
  const refund = formatMoney(48 * t.rate, {
    currency: t.currency,
    locale,
    short: true,
  });
  const tasks: readonly Task[] = [
    {
      id: "refund",
      icon: Undo2,
      title: t.refund(t.refundName),
      text: t.refundText,
      action: t.refundDo(refund),
    },
    {
      id: "parcel",
      icon: Package,
      title: t.parcel,
      text: t.parcelText,
      action: t.parcelDo,
    },
    {
      id: "stock",
      icon: PackageOpen,
      title: t.stock,
      text: t.stockText,
      action: t.stockDo,
    },
  ];
  const open = tasks.filter(({ id }) => !done.includes(id));
  return (
    <Card>
      <CardTitle>{t.needsYou}</CardTitle>
      <ContentTransition value={open.length === 0}>
        {open.length === 0 ? (
          <EmptyState icon={CircleCheckBig} title={t.nothing} />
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
  const t = useTexts(texts);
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
            <TextMorph text={t.sold(total.toLocaleString(locale))} />
          }
        />
        <Sparkline
          data={sold}
          label={t.trend(name)}
          style={{ flex: "none", width: 96 }}
        />
      </ListRow>
    </ListItem>
  );
}

function Overview() {
  const t = useTexts(texts);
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
    <div style={{ height: 760 }}>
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
                {t.title}
              </h2>
              <SegmentedControl
                label={t.period}
                options={[
                  { value: "7", label: t.days7 },
                  { value: "30", label: t.days30 },
                  { value: "90", label: t.days90 },
                ]}
                value={preset}
                onValueChange={(next) => setRange(latest(Number(next)))}
                fill={isPhone}
                style={{ width: isPhone ? "100%" : undefined }}
              />
              <DatePicker
                label={t.dates}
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
                  <CardTitle>{t.addedUp}</CardTitle>
                  <LineChart
                    height={208}
                    xKey="date"
                    xFormat={{ month: "short", day: "numeric" }}
                    valueFormat={{
                      style: "currency",
                      currency: t.currency,
                      maximumFractionDigits: 0,
                    }}
                    config={{
                      now: { label: t.now },
                      before: { label: t.before },
                    }}
                    data={addedUp(days).map((sales, index) => ({
                      date: days[index]?.date,
                      now: sales * t.rate,
                      before: (before[index] ?? 0) * t.rate,
                    }))}
                  />
                </Card>
                <Card>
                  <CardTitle>{t.bestSellers}</CardTitle>
                  <List style={{ marginInline: "calc(var(--space-6) * -1)" }}>
                    <Seller
                      picture={<Ware kind="cup" />}
                      name={t.cup}
                      share={0.42}
                      days={days}
                    />
                    <Seller
                      picture={<Ware kind="bowl" />}
                      name={t.bowl}
                      share={0.31}
                      days={days}
                    />
                    <Seller
                      picture={<Ware kind="plate" />}
                      name={t.plate}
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

function BeforeTheFigures() {
  const t = useTexts(texts);
  const { state: copied, run } = useFeedback();
  const [state, setState] = useState("loading");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("ready"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  const range = latest(30);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "empty", label: t.stateEmpty },
          { value: "failed", label: t.stateFailed },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ justifyContent: "center", width: "100%", minHeight: 264 }}>
        <ContentTransition
          value={isLoading || state === "ready" ? "figures" : state}
        >
          {state === "failed" ? (
            <ErrorBanner
              title={t.failedTitle}
              action={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  {t.tryAgain}
                </Button>
              }
            >
              {t.failedText}
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={Store}
              title={t.emptyTitle}
              description={t.emptyText}
              actions={
                <FeedbackButton
                  tone="primary"
                  feedback={copied}
                  onClick={() =>
                    void run(() =>
                      navigator.clipboard.writeText(window.location.origin),
                    )
                  }
                >
                  {t.copyLink}
                </FeedbackButton>
              }
            />
          ) : (
            <Figures
              days={isLoading ? undefined : figuresOf(range)}
              earlier={figuresOf({
                from: movedBy(range.from, -30),
                to: movedBy(range.from, -1),
              })}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function DashboardDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleOverview} flush of={Overview} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheFigures} />
    </Examples>
  );
}
