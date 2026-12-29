import { BellPlus, Check, RotateCcw, Smartphone } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { CodeVersions } from "../../registry/ui/code-versions";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DateLabel } from "../../registry/ui/date-label";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner } from "../../registry/ui/error-banner";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { InlineMeta } from "../../registry/ui/metadata";
import { Page } from "../../registry/ui/page";
import { Prose } from "../../registry/ui/prose";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Surface } from "../../registry/ui/surface";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "更新履歴", zh: "更新日志", en: "Changelog" },
  group: "screens",
  topic: "reading",
};

export const texts = defineTexts({
  ja: {
    exampleLog: "絞り込みつきの更新履歴",
    exampleStates: "読み込み中、空、失敗",
    title: "新着情報",
    subscribe: "購読する",
    subscribed: "購読中",
    filter: "製品で絞り込む",
    api: "API",
    dashboard: "ダッシュボード",
    app: "モバイルアプリ",
    lastVisit: "前回の閲覧は12月1日です",
    actionNeeded: "3月31日までに対応が必要",
    before: "変更前",
    after: "変更後",
    beforeAfter: "変更前後",
    showOlder: "前の更新を見る",
    retryTitle: "Webhookを丸1日かけて再送",
    retry1:
      "サーバーが落ちている場合、24時間以内に5回まで再試行するようになりました。",
    retry2:
      "失敗したイベントは30日間ダッシュボードに残り、手動で再送できます。",
    filterTitle: "取引先から請求書を検索",
    filter1: "名前、メールアドレス、取引先番号が検索対象に加わりました。",
    filter2: "検索条件を保存してサイドバーからいつでも開けます。",
    amountTitle: "金額をすべて整数で表記",
    amount1:
      "APIの金額を通貨ごとの最小単位の整数に統一し、外貨でも端数の誤差が出なくなりました。",
    amount2: "バージョン3は2027年3月31日まで引き続き動作します。",
    approveTitle: "スマートフォンから請求書を承認",
    approve1: "承認待ちの請求書が届くとすぐに通知されます。",
    approve2: "ロック画面からそのまま承認や差し戻しができます。",
    darkTitle: "ダークモード",
    dark1:
      "ダッシュボードが端末の設定に追従します。手動で明暗を切り替えることもできます。",
    correctTitle: "送信後の請求書を訂正",
    correct1: "元の請求書を参照する訂正を発行でき、両方が記録に残ります。",
    scanTitle: "紙の領収書を撮影して読み取り",
    scan1: "アプリが日付と金額、消費税を読み取り、確認してから保存できます。",
    state: "状態",
    stateLoading: "読み込み中",
    stateEmpty: "空",
    stateFailed: "失敗",
    emptyTitle: "モバイルアプリの更新はまだありません",
    showAll: "すべて表示",
    failedTitle: "更新履歴を読み込めませんでした",
    failedText: "請求書の処理には影響ありません。",
    tryAgain: "再試行",
  },
  zh: {
    exampleLog: "带筛选的更新日志",
    exampleStates: "加载中、空、失败",
    title: "最新动态",
    subscribe: "订阅",
    subscribed: "已订阅",
    filter: "按产品筛选",
    api: "API",
    dashboard: "控制台",
    app: "移动应用",
    lastVisit: "上次访问是12月1日",
    actionNeeded: "需在3月31日前处理",
    before: "变更前",
    after: "变更后",
    beforeAfter: "变更前后对比",
    showOlder: "查看更早更新",
    retryTitle: "Webhook支持24小时重试",
    retry1: "当你的服务器不可用时，系统会在24小时内重试5次。",
    retry2: "失败的事件会在控制台保留30天，方便随时重新发送。",
    filterTitle: "按客户查找账单",
    filter1: "搜索范围现已涵盖姓名、电子邮箱和客户编号。",
    filter2: "保存常用搜索后，可随时从侧边栏直接打开。",
    amountTitle: "金额统一采用整数",
    amount1: "API现以币种的最小单位收发整数金额，避免舍入误差。",
    amount2: "第3版将继续运行至2027年3月31日。",
    approveTitle: "在手机上审批账单",
    approve1: "有待审批的账单时，你会立即收到推送通知。",
    approve2: "直接在锁屏界面即可批准或退回。",
    darkTitle: "深色模式",
    dark1: "控制台默认跟随系统外观，也可手动选择浅色或深色。",
    correctTitle: "发送后更正账单",
    correct1: "更正单会关联原账单，两份记录都会妥善保留。",
    scanTitle: "拍照识别纸质收据",
    scan1: "应用会自动读取日期、金额和税额，核对后即可保存。",
    state: "状态",
    stateLoading: "加载中",
    stateEmpty: "空",
    stateFailed: "失败",
    emptyTitle: "移动应用暂无更新",
    showAll: "显示全部",
    failedTitle: "无法加载更新日志",
    failedText: "这不会影响你的账单业务。",
    tryAgain: "重试",
  },
  en: {
    exampleLog: "Changelog with filters",
    exampleStates: "Loading, empty, failed",
    title: "What’s new",
    subscribe: "Subscribe",
    subscribed: "Subscribed",
    filter: "Filter by product",
    api: "API",
    dashboard: "Dashboard",
    app: "Mobile app",
    lastVisit: "Your last visit was December 1",
    actionNeeded: "Action needed by March 31",
    before: "Before",
    after: "After",
    beforeAfter: "Before and after",
    showOlder: "Older updates",
    retryTitle: "Webhooks retry for a full day",
    retry1: "If your server is down, we now retry five times over 24 hours.",
    retry2:
      "Failed events stay in the dashboard for 30 days so you can resend them.",
    filterTitle: "Find invoices by customer",
    filter1: "Search now covers names, email addresses, and customer numbers.",
    filter2: "Save a search to open it again from the sidebar.",
    amountTitle: "Amounts use whole numbers",
    amount1:
      "The API now takes and returns amounts in each currency’s smallest unit, avoiding rounding errors.",
    amount2: "Version 3 continues working until March 31, 2027.",
    approveTitle: "Approve invoices on your phone",
    approve1:
      "Get a notification as soon as an invoice is waiting for your review.",
    approve2: "Approve or return it straight from the lock screen.",
    darkTitle: "Dark mode",
    dark1:
      "The dashboard follows your system setting, or you can pick light or dark yourself.",
    correctTitle: "Correct an invoice after sending",
    correct1:
      "A correction refers to the original invoice, and both stay on record.",
    scanTitle: "Scan paper receipts",
    scan1:
      "The app reads the date, amount, and tax for you to check before saving.",
    state: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateFailed: "Failed",
    emptyTitle: "No mobile app updates yet",
    showAll: "Show all",
    failedTitle: "Could not load updates",
    failedText: "Your invoices are not affected.",
    tryAgain: "Try again",
  },
});

type Product = "api" | "dashboard" | "app";

function AmountChange() {
  const t = useTexts(texts);
  const [shown, setShown] = useState("after");
  return (
    <CodeVersions
      label={t.beforeAfter}
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: t.before, code: `"total": "124.00"` },
        { value: "after", label: t.after, code: `"total": 12400` },
      ]}
    />
  );
}

interface Update {
  readonly at: Date;
  readonly product: Product;
  readonly name: string;
  readonly version: string;
  readonly title: string;
  readonly points: readonly string[];
  readonly trailing?: ReactNode;
  readonly code?: ReactNode;
}

const lastVisit = new Date(2026, 11, 1);

function useUpdates(): readonly Update[] {
  const t = useTexts(texts);
  return [
    {
      at: new Date(2026, 11, 14),
      product: "api",
      name: t.api,
      version: "4.2",
      title: t.retryTitle,
      points: [t.retry1, t.retry2],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: t.dashboard,
      version: "7.1",
      title: t.filterTitle,
      points: [t.filter1, t.filter2],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: t.api,
      version: "4.0",
      title: t.amountTitle,
      points: [t.amount1, t.amount2],
      trailing: <Badge tone="warning">{t.actionNeeded}</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: t.app,
      version: "3.4",
      title: t.approveTitle,
      points: [t.approve1, t.approve2],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: t.dashboard,
      version: "7.0",
      title: t.darkTitle,
      points: [t.dark1],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: t.api,
      version: "3.9",
      title: t.correctTitle,
      points: [t.correct1],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: t.app,
      version: "3.3",
      title: t.scanTitle,
      points: [t.scan1],
    },
  ];
}

const wait = (ms: number) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });

function Entries({ updates }: { readonly updates: readonly Update[] }) {
  return (
    <Timeline>
      {updates.map((update) => (
        <TimelineItem
          key={update.version + update.product}
          title={<h3>{update.title}</h3>}
          at={
            <InlineMeta
              uniform
              items={[
                <DateLabel key="at" at={update.at.getTime()} size="small" />,
                update.name,
                update.version,
              ]}
            />
          }
          trailing={update.trailing}
        >
          <Prose size="compact">
            <ul>
              {update.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {update.code}
          </Prose>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function SubscribeButton() {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const [isOn, setIsOn] = useState(false);
  return isOn ? (
    <Button
      tone="secondary"
      leading={<Icon icon={Check} />}
      onClick={() => setIsOn(false)}
    >
      {t.subscribed}
    </Button>
  ) : (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={BellPlus} />}
      onClick={() =>
        void run(async () => {
          await wait(900);
          window.setTimeout(() => setIsOn(true), 1200);
        })
      }
    >
      {t.subscribe}
    </FeedbackButton>
  );
}

function Changelog() {
  const t = useTexts(texts);
  const updates = useUpdates();
  const [products, setProducts] = useState<Product[]>([]);
  const [isWhole, setIsWhole] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isPhone = useNarrow(600);
  const shown = updates
    .slice(0, isWhole ? undefined : 5)
    .filter(
      ({ product }) => products.length === 0 || products.includes(product),
    );
  const fresh = shown.filter(({ at }) => at > lastVisit);
  const seen = shown.filter(({ at }) => at <= lastVisit);
  return (
    <div style={{ height: 720 }}>
      <Page>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "var(--text-title)",
              lineHeight: "var(--leading-title)",
            }}
          >
            {t.title}
          </h1>
          <SubscribeButton />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            margin: "0 var(--space-4) var(--space-4)",
            overflow: "clip",
          }}
        >
          <ScrollArea style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-12)",
                maxWidth: 576,
                margin: "0 auto",
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12)",
              }}
            >
              <ToggleGroup
                multiple
                label={t.filter}
                value={products}
                onValueChange={setProducts}
              >
                <Toggle value="api">{t.api}</Toggle>
                <Toggle value="dashboard">{t.dashboard}</Toggle>
                <Toggle value="app">{t.app}</Toggle>
              </ToggleGroup>
              <ContentTransition
                value={products.toSorted().join(" ")}
                animateHeight={false}
              >
                <div style={{ display: "grid", gap: "var(--space-12)" }}>
                  {fresh.length > 0 && <Entries updates={fresh} />}
                  {fresh.length > 0 && seen.length > 0 && (
                    <Separator>{t.lastVisit}</Separator>
                  )}
                  {seen.length > 0 && <Entries updates={seen} />}
                </div>
              </ContentTransition>
              {!isWhole && (
                <FeedbackButton
                  tone="secondary"
                  feedback={isLoading ? "working" : "idle"}
                  style={{ alignSelf: "center" }}
                  onClick={() => {
                    setIsLoading(true);
                    void wait(1000).then(() => {
                      setIsLoading(false);
                      setIsWhole(true);
                    });
                  }}
                >
                  {t.showOlder}
                </FeedbackButton>
              )}
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}

function BeforeTheEntries() {
  const t = useTexts(texts);
  const updates = useUpdates();
  const [state, setState] = useState("empty");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("all"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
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
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 320 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title={t.failedTitle}
              action={
                <Button
                  tone="danger"
                  size="compact"
                  leading={<Icon icon={RotateCcw} />}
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
              icon={Smartphone}
              title={t.emptyTitle}
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  {t.showAll}
                </Button>
              }
            />
          ) : (
            <Entries updates={updates.slice(0, 2)} />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function ChangelogDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleLog} flush of={Changelog} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheEntries} />
    </Examples>
  );
}
