var e={texts:{exampleGuide:`탐색과 검색이 있는 가이드`,exampleStates:`불러오는 중, 없음, 실패`,docs:`청구서 문서`,navigation:`문서 탐색`,search:`검색`,searchDocs:`문서 검색`,pages:`페이지`,version:`버전`,copyPage:`AI용 복사`,updated:`12월 14일 업데이트`,minutes:`읽는 시간 4분`,oldTitle:`버전 3 문서를 보고 있어요`,oldText:`버전 4에서는 하루 동안 재전송을 시도해요.`,toLatest:`버전 4 보기`,start:`시작하기`,intro:`소개`,introLead:`코드로 청구서를 만들고 발송한 뒤 결제 여부까지 확인해요.`,quickstart:`빠른 시작`,quickstartLead:`5분 만에 나에게 첫 청구서를 보내 보세요. 테스트 모드에서는 결제가 일어나지 않아요.`,keys:`API 키`,keysLead:`모든 요청에는 API 키가 필요해요. 테스트용과 운영용 키를 분리해 보관하세요.`,invoices:`청구서`,create:`생성 및 발송`,createLead:`청구서를 초안으로 작성해 검토한 뒤 이메일이나 링크로 보내요.`,correct:`청구서 정정`,correctLead:`발송된 청구서는 바꿀 수 없어요. 원본을 참조하는 정정 청구서를 새로 발행하세요.`,files:`PDF 파일`,languages:`언어 및 형식`,languagesLead:`고객의 언어와 현지 날짜, 숫자 형식에 맞춰 청구서를 인쇄해요.`,logo:`로고 설정`,logoLead:`로고를 한 번 올려 두면 새로 만드는 모든 청구서에 표시돼요.`,webhooks:`웹훅`,receive:`웹훅 받기`,events:`이벤트 종류`,eventsLead:`invoice.created부터 invoice.paid까지 전송되는 모든 이벤트예요.`,limits:`오류 및 한도`,limitsLead:`각 오류 코드의 의미와 분당 요청 한도를 안내해요.`,receiveLead:`청구서가 결제되는 즉시 서버로 알려 드리므로 따로 조회할 필요가 없어요.`,install:`라이브러리 설치`,installText:`라이브러리가 서명을 대신 검증해 줘요. 외부 의존성은 없어요.`,endpoint:`엔드포인트 추가`,step1:`대시보드의 웹훅 메뉴에서 https로 시작하는 주소를 입력해요.`,step2:`필요한 이벤트를 고르세요. 보통 invoice.paid부터 시작해요.`,step3:`서명 시크릿을 복사해 환경 변수에 저장해요.`,verify:`서명 확인`,verifyText:`모든 요청에는 서명이 담겨 있어요. 서명이 다르면 저희가 보낸 요청이 아니에요.`,language:`프로그래밍 언어`,manager:`패키지 매니저`,rawTitle:`원본 본문을 그대로 전달하세요`,rawText:`프레임워크가 본문을 파싱하고 나면 서명이 일치하지 않아요.`,answer:`10초 안에 응답하세요`,answerText:`먼저 2xx 상태 코드를 반환하고 후속 작업을 처리하세요. 응답이 늦으면 실패로 간주돼요.`,retries:`서버가 응답하지 않을 때`,retriesText:`서버가 응답할 때까지 다시 시도해요. 마지막 시도 후에도 이벤트는 30일 동안 대시보드에 남아요.`,attempt:`시도`,sentAfter:`전송 시점`,at1:`즉시`,at2:`5분 후`,at3:`2시간 후`,at4:`8시간 후`,at5:`24시간 후`,test:`내 컴퓨터에서 테스트`,testText:`이 명령어는 테스트 이벤트를 로컬 서버로 전달해요.`,helpful:`이 페이지가 도움이 되었나요?`,yes:`도움 됨`,no:`아쉬움`,missing:`어떤 내용이 부족했나요?`,missingHint:`찾고 있던 내용…`,send:`보내기`,thanks:`의견을 보내 주셔서 고맙습니다`,state:`상태`,stateLoading:`불러오는 중`,stateMissing:`없음`,stateFailed:`실패`,missingTitle:`버전 3에는 ‘청구서 정정’이 없어요`,missingText:`정정 기능은 버전 4에서 추가되었어요.`,openLatest:`버전 4에서 열기`,failedTitle:`페이지를 불러오지 못했어요`,failedText:`네트워크 연결을 확인한 뒤 다시 시도해 주세요.`,tryAgain:`다시 시도`},code:{guide:`import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { CodeCommand } from "./ui/code-block";
import { CodeVersions, CommandVersions } from "./ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Shortcut } from "./ui/kbd";
import { MessageRating, type Rating } from "./ui/message";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageContents } from "./ui/page-contents";
import { Prose, ProseTable } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { useNarrow } from "./ui/use-narrow";

const installs = [
  { value: "npm", label: "npm", code: "npm install @example/invoices" },
  { value: "pnpm", label: "pnpm", code: "pnpm add @example/invoices" },
  { value: "yarn", label: "yarn", code: "yarn add @example/invoices" },
  { value: "bun", label: "bun", code: "bun add @example/invoices" },
];

const checks = [
  {
    value: "typescript",
    label: "TypeScript",
    code: \`import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});\`,
  },
  {
    value: "python",
    label: "Python",
    code: \`from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204\`,
  },
  {
    value: "go",
    label: "Go",
    code: \`func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}\`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useGuidePages() {
  return [
    {
      id: "intro",
      title: "소개",
      lead: "코드로 청구서를 만들고 발송한 뒤 결제 여부까지 확인해요.",
    },
    {
      id: "quickstart",
      title: "빠른 시작",
      lead: "5분 만에 나에게 첫 청구서를 보내 보세요. 테스트 모드에서는 결제가 일어나지 않아요.",
    },
    {
      id: "keys",
      title: "API 키",
      lead: "모든 요청에는 API 키가 필요해요. 테스트용과 운영용 키를 분리해 보관하세요.",
    },
    {
      id: "create",
      title: "생성 및 발송",
      lead: "청구서를 초안으로 작성해 검토한 뒤 이메일이나 링크로 보내요.",
    },
    {
      id: "correct",
      title: "청구서 정정",
      lead: "발송된 청구서는 바꿀 수 없어요. 원본을 참조하는 정정 청구서를 새로 발행하세요.",
    },
    {
      id: "languages",
      title: "언어 및 형식",
      lead: "고객의 언어와 현지 날짜, 숫자 형식에 맞춰 청구서를 인쇄해요.",
    },
    {
      id: "logo",
      title: "로고 설정",
      lead: "로고를 한 번 올려 두면 새로 만드는 모든 청구서에 표시돼요.",
    },
    {
      id: "receive",
      title: "웹훅 받기",
      lead: "청구서가 결제되는 즉시 서버로 알려 드리므로 따로 조회할 필요가 없어요.",
    },
    {
      id: "events",
      title: "이벤트 종류",
      lead: "invoice.created부터 invoice.paid까지 전송되는 모든 이벤트예요.",
    },
    {
      id: "limits",
      title: "오류 및 한도",
      lead: "각 오류 코드의 의미와 분당 요청 한도를 안내해요.",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "라이브러리 설치" },
    { id: "endpoint", label: "엔드포인트 추가" },
    { id: "verify", label: "서명 확인" },
    { id: "answer", label: "10초 안에 응답하세요" },
    { id: "retries", label: "서버가 응답하지 않을 때" },
    { id: "test", label: "내 컴퓨터에서 테스트" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["즉시", "5분 후", "2시간 후"];
  return (
    <>
      <h2 id="install">라이브러리 설치</h2>
      <p>라이브러리가 서명을 대신 검증해 줘요. 외부 의존성은 없어요.</p>
      <CommandVersions
        label="패키지 매니저"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">엔드포인트 추가</h2>
      <ol>
        <li>대시보드의 웹훅 메뉴에서 https로 시작하는 주소를 입력해요.</li>
        <li>필요한 이벤트를 고르세요. 보통 invoice.paid부터 시작해요.</li>
        <li>서명 시크릿을 복사해 환경 변수에 저장해요.</li>
      </ol>
      <h2 id="verify">서명 확인</h2>
      <p>
        모든 요청에는 서명이 담겨 있어요. 서명이 다르면 저희가 보낸 요청이
        아니에요.
      </p>
      <CodeVersions
        label="프로그래밍 언어"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="원본 본문을 그대로 전달하세요">
        프레임워크가 본문을 파싱하고 나면 서명이 일치하지 않아요.
      </Notice>
      <h2 id="answer">10초 안에 응답하세요</h2>
      <p>
        먼저 2xx 상태 코드를 반환하고 후속 작업을 처리하세요. 응답이 늦으면
        실패로 간주돼요.
      </p>
      <h2 id="retries">서버가 응답하지 않을 때</h2>
      <p>
        서버가 응답할 때까지 다시 시도해요. 마지막 시도 후에도 이벤트는 30일
        동안 대시보드에 남아요.
      </p>
      <ProseTable label="서버가 응답하지 않을 때">
        <thead>
          <tr>
            <th>시도</th>
            <th>전송 시점</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "8시간 후", "24시간 후"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">내 컴퓨터에서 테스트</h2>
      <p>이 명령어는 테스트 이벤트를 로컬 서버로 전달해요.</p>
      <CodeCommand command="invoices listen --forward-to localhost:3000/webhooks" />
    </>
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

function Helpful() {
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>
          의견을 보내 주셔서 고맙습니다
        </p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              이 페이지가 도움이 되었나요?
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="도움 됨"
              badLabel="아쉬움"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="어떤 내용이 부족했나요?"
              placeholder="찾고 있던 내용…"
              minRows={2}
              style={{ marginTop: "var(--space-6)" }}
              footer={
                <FeedbackButton
                  tone="secondary"
                  size="small"
                  feedback={state}
                  style={{ marginInlineStart: "auto" }}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((resolve) => {
                        window.setTimeout(resolve, 900);
                      });
                      window.setTimeout(() => setIsSent(true), 1200);
                    })
                  }
                >
                  보내기
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

export function Guide() {
  const pages = useGuidePages();
  const sections = useSections();
  const [pageId, setPageId] = useState("receive");
  const [version, setVersion] = useState<Version>("4");
  const [isSearching, setIsSearching] = useState(false);
  const [asked, setAsked] = useState<{ readonly section?: string }>({});
  const article = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);

  const at = Math.max(
    0,
    pages.findIndex(({ id }) => id === pageId),
  );
  const page = pages[at]!;
  const before = pages[at - 1] ?? pages.at(-1)!;
  const after = pages[at + 1] ?? pages[0]!;
  const hasSections = page.id === "receive";
  const go = (id: string, section?: string) => {
    setPageId(id);
    setAsked({ section });
  };
  useEffect(() => {
    if (asked.section === undefined) view.current?.scrollTo({ top: 0 });
    else
      document
        .getElementById(asked.section)
        ?.scrollIntoView({ block: "start" });
  }, [asked, pageId]);
  const link = (id: string) => ({
    current: id === pageId,
    onClick: () => go(id),
    children: pages.find((each) => each.id === id)?.title,
  });
  const contents = hasSections && (
    <PageContents
      breakpoint={1400}
      items={sections}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 176,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <SidebarProvider>
      <div style={{ height: "100dvh" }}>
        <Page>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              padding: "var(--space-6) var(--space-8)",
            }}
          >
            <SidebarTrigger />
            {!isPhone && <Icon icon={BookOpen} size={20} />}
            <strong style={{ marginInlineEnd: "auto" }}>청구서 문서</strong>
            {isPhone ? (
              <IconButton
                label="검색"
                tone="plain"
                onClick={() => setIsSearching(true)}
              >
                <Icon icon={Search} size={20} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={Search} />}
                trailing={<Shortcut keys={["mod", "K"]} />}
                onClick={() => setIsSearching(true)}
              >
                검색
              </Button>
            )}
            <Select
              label="버전"
              value={version}
              onValueChange={setVersion}
              options={[
                { value: "4", label: "4.2" },
                { value: "3", label: "3.9" },
              ]}
              style={{ width: 80 }}
            />
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="문서 탐색" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="시작하기">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="청구서">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="PDF 파일">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="웹훅">
                    <SidebarItem {...link("receive")} />
                    <SidebarItem {...link("events")} />
                  </SidebarBranch>
                  <SidebarItem {...link("limits")} />
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: isNarrow ? "column" : "row-reverse",
                minWidth: 0,
                overflow: "clip",
                margin: "0 var(--space-4) var(--space-4)",
              }}
            >
              {!isNarrow && contents}
              <ScrollArea
                key={page.id}
                viewportRef={view}
                style={{ flex: 1 }}
                viewportProps={
                  isPhone ? { style: { marginInlineEnd: 0 } } : undefined
                }
              >
                <div
                  style={{
                    maxWidth: 640,
                    padding: isPhone
                      ? "var(--space-5) var(--space-8) var(--space-8)"
                      : \`\${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)\`,
                  }}
                >
                  {isNarrow && contents}
                  <article
                    ref={article}
                    style={{
                      ...column,
                      gap: "var(--space-12)",
                    }}
                  >
                    {version === "3" && (
                      <Notice
                        title="버전 3 문서를 보고 있어요"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            버전 4 보기
                          </Button>
                        }
                      >
                        버전 4에서는 하루 동안 재전송을 시도해요.
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={["12월 14일 업데이트", "읽는 시간 4분"]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="AI용 복사"
                          text={() => article.current?.innerText ?? ""}
                        />
                      </div>
                      {hasSections && <ReceiveWebhooks version={version} />}
                    </Prose>
                    <Separator />
                    <Helpful key={page.id} />
                    <ButtonPair
                      first={{
                        label: before.title,
                        icon: ArrowLeft,
                        tone: "secondary",
                        onClick: () => go(before.id),
                      }}
                      second={{
                        label: after.title,
                        icon: ArrowRight,
                        tone: "primary",
                        onClick: () => go(after.id),
                      }}
                    />
                  </article>
                </div>
              </ScrollArea>
            </Surface>
          </div>
        </Page>
      </div>
      <CommandDialog
        open={isSearching}
        onOpenChange={setIsSearching}
        hotkey="k"
        label="문서 검색"
      >
        <Command>
          <CommandInput placeholder="문서 검색" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="페이지">
              {pages.map(({ id, title, lead }) => (
                <CommandItem
                  key={id}
                  keywords={[lead]}
                  description={lead}
                  value={title}
                  onSelect={() => go(id)}
                >
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="웹훅 받기">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => go("receive", id)}>
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}`,"before-the-text":`import { FileX } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheText() {
  const [state, setState] = useState("missing");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("missing"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "missing", label: "없음" },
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
              <SkeletonShape shape="text" count={3} />
              <SkeletonShape
                shape="text"
                count={4}
                style={{ marginTop: "var(--space-12)" }}
              />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="페이지를 불러오지 못했어요"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  다시 시도
                </Button>
              }
            >
              네트워크 연결을 확인한 뒤 다시 시도해 주세요.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FileX}
              title="버전 3에는 ‘청구서 정정’이 없어요"
              description="정정 기능은 버전 4에서 추가되었어요."
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  버전 4에서 열기
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};