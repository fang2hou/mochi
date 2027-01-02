var e={texts:{exampleLog:`含篩選器的更新日誌`,exampleStates:`載入中、空白、失敗`,title:`最新更新`,subscribe:`訂閱`,subscribed:`已訂閱`,filter:`依產品篩選`,api:`API`,dashboard:`控制台`,app:`行動App`,lastVisit:`你上次造訪是12月1日`,actionNeeded:`請於3月31日前處理`,before:`變更前`,after:`變更後`,beforeAfter:`變更前後對照`,showOlder:`查看較舊更新`,retryTitle:`Webhook持續重試一整天`,retry1:`當你的伺服器無法連線時，系統現在會在24小時內重試5次。`,retry2:`失敗的事件會在控制台保留30天，可隨時手動重送。`,filterTitle:`依客戶搜尋請款單`,filter1:`搜尋範圍現在涵蓋姓名、電子郵件與客戶編號。`,filter2:`儲存常用搜尋條件後，可直接從側邊欄快速開啟。`,amountTitle:`金額改為整數格式`,amount1:`API現在以各幣別的最小單位收發整數金額，避免四捨五入產生誤差。`,amount2:`第3版將持續運作至2027年3月31日。`,approveTitle:`用手機簽核請款單`,approve1:`有請款單等待簽核時，你會立即收到推播通知。`,approve2:`在鎖定畫面上就能直接核准或退回。`,darkTitle:`深色模式`,dark1:`控制台會自動跟隨系統設定，你也可以手動切換淺色或深色。`,correctTitle:`寄出後更正請款單`,correct1:`更正單會參照原本的請款單，兩筆紀錄都會完整保留。`,scanTitle:`翻拍紙本收據`,scan1:`App會自動辨識日期、金額與稅額，供你確認後儲存。`,state:`狀態`,stateLoading:`載入中`,stateEmpty:`空白`,stateFailed:`失敗`,emptyTitle:`行動App目前尚無更新`,showAll:`顯示全部`,failedTitle:`無法載入更新內容`,failedText:`你的請款單作業不受影響。`,tryAgain:`重試`},code:{changelog:`import { BellPlus, Check } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { CodeVersions } from "./ui/code-versions";
import { ContentTransition } from "./ui/content-transition";
import { DateLabel } from "./ui/date-label";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Surface } from "./ui/surface";
import { Timeline, TimelineItem } from "./ui/timeline";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { useNarrow } from "./ui/use-narrow";

type Product = "api" | "dashboard" | "app";

function AmountChange() {
  const [shown, setShown] = useState("after");
  return (
    <CodeVersions
      label="變更前後對照"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "變更前", code: \`"total": "124.00"\` },
        { value: "after", label: "變更後", code: \`"total": 12400\` },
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
  return [
    {
      at: new Date(2026, 11, 14),
      product: "api",
      name: "API",
      version: "4.2",
      title: "Webhook持續重試一整天",
      points: [
        "當你的伺服器無法連線時，系統現在會在24小時內重試5次。",
        "失敗的事件會在控制台保留30天，可隨時手動重送。",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "控制台",
      version: "7.1",
      title: "依客戶搜尋請款單",
      points: [
        "搜尋範圍現在涵蓋姓名、電子郵件與客戶編號。",
        "儲存常用搜尋條件後，可直接從側邊欄快速開啟。",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "金額改為整數格式",
      points: [
        "API現在以各幣別的最小單位收發整數金額，避免四捨五入產生誤差。",
        "第3版將持續運作至2027年3月31日。",
      ],
      trailing: <Badge tone="warning">請於3月31日前處理</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "行動App",
      version: "3.4",
      title: "用手機簽核請款單",
      points: [
        "有請款單等待簽核時，你會立即收到推播通知。",
        "在鎖定畫面上就能直接核准或退回。",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "控制台",
      version: "7.0",
      title: "深色模式",
      points: ["控制台會自動跟隨系統設定，你也可以手動切換淺色或深色。"],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "寄出後更正請款單",
      points: ["更正單會參照原本的請款單，兩筆紀錄都會完整保留。"],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "行動App",
      version: "3.3",
      title: "翻拍紙本收據",
      points: ["App會自動辨識日期、金額與稅額，供你確認後儲存。"],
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
  const { state, run } = useFeedback();
  const [isOn, setIsOn] = useState(false);
  return isOn ? (
    <Button
      tone="secondary"
      leading={<Icon icon={Check} />}
      onClick={() => setIsOn(false)}
    >
      已訂閱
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
      訂閱
    </FeedbackButton>
  );
}

export function Changelog() {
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
    <div style={{ height: "100dvh" }}>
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
            最新更新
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
                label="依產品篩選"
                value={products}
                onValueChange={setProducts}
              >
                <Toggle value="api">API</Toggle>
                <Toggle value="dashboard">控制台</Toggle>
                <Toggle value="app">行動App</Toggle>
              </ToggleGroup>
              <ContentTransition
                value={products.toSorted().join(" ")}
                animateHeight={false}
              >
                <div style={{ display: "grid", gap: "var(--space-12)" }}>
                  {fresh.length > 0 && <Entries updates={fresh} />}
                  {fresh.length > 0 && seen.length > 0 && (
                    <Separator>你上次造訪是12月1日</Separator>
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
                  查看較舊更新
                </FeedbackButton>
              )}
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}`,"before-the-entries":`import { RotateCcw, Smartphone } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CodeVersions } from "./ui/code-versions";
import { ContentTransition } from "./ui/content-transition";
import { DateLabel } from "./ui/date-label";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { Icon } from "./ui/icon";
import { InlineMeta } from "./ui/metadata";
import { Prose } from "./ui/prose";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { Timeline, TimelineItem } from "./ui/timeline";

type Product = "api" | "dashboard" | "app";

function AmountChange() {
  const [shown, setShown] = useState("after");
  return (
    <CodeVersions
      label="變更前後對照"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "變更前", code: \`"total": "124.00"\` },
        { value: "after", label: "變更後", code: \`"total": 12400\` },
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

function useUpdates(): readonly Update[] {
  return [
    {
      at: new Date(2026, 11, 14),
      product: "api",
      name: "API",
      version: "4.2",
      title: "Webhook持續重試一整天",
      points: [
        "當你的伺服器無法連線時，系統現在會在24小時內重試5次。",
        "失敗的事件會在控制台保留30天，可隨時手動重送。",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "控制台",
      version: "7.1",
      title: "依客戶搜尋請款單",
      points: [
        "搜尋範圍現在涵蓋姓名、電子郵件與客戶編號。",
        "儲存常用搜尋條件後，可直接從側邊欄快速開啟。",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "金額改為整數格式",
      points: [
        "API現在以各幣別的最小單位收發整數金額，避免四捨五入產生誤差。",
        "第3版將持續運作至2027年3月31日。",
      ],
      trailing: <Badge tone="warning">請於3月31日前處理</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "行動App",
      version: "3.4",
      title: "用手機簽核請款單",
      points: [
        "有請款單等待簽核時，你會立即收到推播通知。",
        "在鎖定畫面上就能直接核准或退回。",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "控制台",
      version: "7.0",
      title: "深色模式",
      points: ["控制台會自動跟隨系統設定，你也可以手動切換淺色或深色。"],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "寄出後更正請款單",
      points: ["更正單會參照原本的請款單，兩筆紀錄都會完整保留。"],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "行動App",
      version: "3.3",
      title: "翻拍紙本收據",
      points: ["App會自動辨識日期、金額與稅額，供你確認後儲存。"],
    },
  ];
}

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

export function BeforeTheEntries() {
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "empty", label: "空白" },
          { value: "failed", label: "失敗" },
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
              title="無法載入更新內容"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  leading={<Icon icon={RotateCcw} />}
                  onClick={() => setState("retrying")}
                >
                  重試
                </Button>
              }
            >
              你的請款單作業不受影響。
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={Smartphone}
              title="行動App目前尚無更新"
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  顯示全部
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
}`}};export{e as default};