var e={texts:{exampleLog:`필터가 있는 변경 내역`,exampleStates:`불러오는 중, 비어 있음, 실패`,title:`새로운 소식`,subscribe:`구독하기`,subscribed:`구독 중`,filter:`제품별 필터`,api:`API`,dashboard:`대시보드`,app:`모바일 앱`,lastVisit:`마지막 방문일은 12월 1일이에요`,actionNeeded:`3월 31일까지 조치 필요`,before:`변경 전`,after:`변경 후`,beforeAfter:`변경 전후 비교`,showOlder:`이전 내역 보기`,retryTitle:`웹훅을 하루 동안 재전송`,retry1:`서버가 내려가 있으면 이제 24시간 동안 다섯 번까지 다시 시도해요.`,retry2:`실패한 이벤트는 대시보드에 30일간 보관되어 언제든 다시 보낼 수 있어요.`,filterTitle:`고객 정보로 청구서 찾기`,filter1:`이제 이름과 이메일 주소, 고객 번호로도 검색할 수 있어요.`,filter2:`검색 조건을 저장해 두고 사이드바에서 바로 열어 보세요.`,amountTitle:`모든 금액을 정수로 처리`,amount1:`API가 각 통화의 최소 단위 정수로 금액을 주고받아 외화에서도 소수점 오차가 생기지 않아요.`,amount2:`버전 3은 2027년 3월 31일까지 계속 작동해요.`,approveTitle:`휴대폰에서 청구서 승인`,approve1:`승인 대기 중인 청구서가 도착하면 즉시 알림을 받아요.`,approve2:`잠금 화면에서 바로 승인하거나 반려할 수 있어요.`,darkTitle:`다크 모드`,dark1:`대시보드가 기기 설정을 따르며 직접 라이트나 다크를 고를 수도 있어요.`,correctTitle:`발송 후 청구서 정정`,correct1:`정정 청구서는 원본 청구서를 참조하며 두 기록 모두 그대로 보존돼요.`,scanTitle:`종이 영수증 촬영 인식`,scan1:`앱이 날짜와 금액, 세액을 읽어 오면 확인 후 저장할 수 있어요.`,state:`상태`,stateLoading:`불러오는 중`,stateEmpty:`비어 있음`,stateFailed:`실패`,emptyTitle:`모바일 앱의 새로운 소식이 아직 없어요`,showAll:`모두 보기`,failedTitle:`변경 내역을 불러오지 못했어요`,failedText:`청구서 처리에는 아무 영향이 없어요.`,tryAgain:`다시 시도`},code:{changelog:`import { BellPlus, Check } from "lucide-react";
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
      label="변경 전후 비교"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "변경 전", code: \`"total": "124.00"\` },
        { value: "after", label: "변경 후", code: \`"total": 12400\` },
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
      title: "웹훅을 하루 동안 재전송",
      points: [
        "서버가 내려가 있으면 이제 24시간 동안 다섯 번까지 다시 시도해요.",
        "실패한 이벤트는 대시보드에 30일간 보관되어 언제든 다시 보낼 수 있어요.",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "대시보드",
      version: "7.1",
      title: "고객 정보로 청구서 찾기",
      points: [
        "이제 이름과 이메일 주소, 고객 번호로도 검색할 수 있어요.",
        "검색 조건을 저장해 두고 사이드바에서 바로 열어 보세요.",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "모든 금액을 정수로 처리",
      points: [
        "API가 각 통화의 최소 단위 정수로 금액을 주고받아 외화에서도 소수점 오차가 생기지 않아요.",
        "버전 3은 2027년 3월 31일까지 계속 작동해요.",
      ],
      trailing: <Badge tone="warning">3월 31일까지 조치 필요</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "모바일 앱",
      version: "3.4",
      title: "휴대폰에서 청구서 승인",
      points: [
        "승인 대기 중인 청구서가 도착하면 즉시 알림을 받아요.",
        "잠금 화면에서 바로 승인하거나 반려할 수 있어요.",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "대시보드",
      version: "7.0",
      title: "다크 모드",
      points: [
        "대시보드가 기기 설정을 따르며 직접 라이트나 다크를 고를 수도 있어요.",
      ],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "발송 후 청구서 정정",
      points: [
        "정정 청구서는 원본 청구서를 참조하며 두 기록 모두 그대로 보존돼요.",
      ],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "모바일 앱",
      version: "3.3",
      title: "종이 영수증 촬영 인식",
      points: ["앱이 날짜와 금액, 세액을 읽어 오면 확인 후 저장할 수 있어요."],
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
      구독 중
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
      구독하기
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
            새로운 소식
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
                label="제품별 필터"
                value={products}
                onValueChange={setProducts}
              >
                <Toggle value="api">API</Toggle>
                <Toggle value="dashboard">대시보드</Toggle>
                <Toggle value="app">모바일 앱</Toggle>
              </ToggleGroup>
              <ContentTransition
                value={products.toSorted().join(" ")}
                animateHeight={false}
              >
                <div style={{ display: "grid", gap: "var(--space-12)" }}>
                  {fresh.length > 0 && <Entries updates={fresh} />}
                  {fresh.length > 0 && seen.length > 0 && (
                    <Separator>마지막 방문일은 12월 1일이에요</Separator>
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
                  이전 내역 보기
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
      label="변경 전후 비교"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "변경 전", code: \`"total": "124.00"\` },
        { value: "after", label: "변경 후", code: \`"total": 12400\` },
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
      title: "웹훅을 하루 동안 재전송",
      points: [
        "서버가 내려가 있으면 이제 24시간 동안 다섯 번까지 다시 시도해요.",
        "실패한 이벤트는 대시보드에 30일간 보관되어 언제든 다시 보낼 수 있어요.",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "대시보드",
      version: "7.1",
      title: "고객 정보로 청구서 찾기",
      points: [
        "이제 이름과 이메일 주소, 고객 번호로도 검색할 수 있어요.",
        "검색 조건을 저장해 두고 사이드바에서 바로 열어 보세요.",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "모든 금액을 정수로 처리",
      points: [
        "API가 각 통화의 최소 단위 정수로 금액을 주고받아 외화에서도 소수점 오차가 생기지 않아요.",
        "버전 3은 2027년 3월 31일까지 계속 작동해요.",
      ],
      trailing: <Badge tone="warning">3월 31일까지 조치 필요</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "모바일 앱",
      version: "3.4",
      title: "휴대폰에서 청구서 승인",
      points: [
        "승인 대기 중인 청구서가 도착하면 즉시 알림을 받아요.",
        "잠금 화면에서 바로 승인하거나 반려할 수 있어요.",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "대시보드",
      version: "7.0",
      title: "다크 모드",
      points: [
        "대시보드가 기기 설정을 따르며 직접 라이트나 다크를 고를 수도 있어요.",
      ],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "발송 후 청구서 정정",
      points: [
        "정정 청구서는 원본 청구서를 참조하며 두 기록 모두 그대로 보존돼요.",
      ],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "모바일 앱",
      version: "3.3",
      title: "종이 영수증 촬영 인식",
      points: ["앱이 날짜와 금액, 세액을 읽어 오면 확인 후 저장할 수 있어요."],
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
        label="상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "empty", label: "비어 있음" },
          { value: "failed", label: "실패" },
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
              title="변경 내역을 불러오지 못했어요"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  leading={<Icon icon={RotateCcw} />}
                  onClick={() => setState("retrying")}
                >
                  다시 시도
                </Button>
              }
            >
              청구서 처리에는 아무 영향이 없어요.
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={Smartphone}
              title="모바일 앱의 새로운 소식이 아직 없어요"
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  모두 보기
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