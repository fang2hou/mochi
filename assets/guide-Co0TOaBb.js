var e={texts:{exampleGuide:`含導覽與搜尋的指南`,exampleStates:`載入中、找不到、失敗`,docs:`請款文件`,navigation:`文件導覽`,search:`搜尋`,searchDocs:`搜尋文件`,pages:`頁面`,version:`版本`,copyPage:`複製給AI`,updated:`12月14日更新`,minutes:`閱讀約4分鐘`,oldTitle:`你正在閱讀第3版`,oldText:`第4版會在24小時內持續重試。`,toLatest:`前往第4版`,start:`開始使用`,intro:`簡介`,introLead:`直接從程式碼建立並寄出請款單，隨時掌握付款進度。`,quickstart:`快速入門`,quickstartLead:`五分鐘內寄出第一張請款單給自己。測試模式下不會實際扣款。`,keys:`API金鑰`,keysLead:`每次請求都必須附帶API金鑰。請分開保存測試用與正式環境的金鑰。`,invoices:`請款單`,create:`建立與傳送`,createLead:`先將請款單存成草稿，確認無誤後再透過電子郵件或連結寄出。`,correct:`更正請款單`,correctLead:`已寄出的請款單無法修改。請改為開立參照原單的更正單。`,files:`PDF檔案`,languages:`語言與格式`,languagesLead:`請款單會依客戶的語言印製，並採用當地的日期與數字格式。`,logo:`公司標誌`,logoLead:`上傳一次標誌，之後新建立的請款單都會自動套用。`,webhooks:`Webhook`,receive:`接收Webhook`,events:`事件類型`,eventsLead:`從invoice.created到invoice.paid的所有通知事件。`,limits:`錯誤與速率限制`,limitsLead:`各個錯誤碼的意義，以及每分鐘可傳送的請求上限。`,receiveLead:`客戶一完成付款，我們就會立即呼叫你的伺服器，無須自行輪詢。`,install:`安裝函式庫`,installText:`函式庫會自動驗證簽章，而且沒有任何外部相依套件。`,endpoint:`新增接收端點`,step1:`在控制台開啟Webhook頁面，輸入以https開頭的網址。`,step2:`勾選需要的事件。多數團隊會從invoice.paid開始。`,step3:`將簽章密鑰複製到你的環境變數中。`,verify:`驗證簽章`,verifyText:`每個請求皆附有簽章。若簽章不符，代表該請求並非由我們發出。`,language:`程式語言`,manager:`套件管理工具`,rawTitle:`傳入原始請求內容`,rawText:`一旦框架解析過請求內容，簽章就會無法比對。`,answer:`於10秒內回應`,answerText:`請先回傳任一2xx狀態碼，再執行後續作業。回應過慢會視為失敗。`,retries:`伺服器無法連線時`,retriesText:`我們會持續重試直到伺服器回應。最後一次嘗試後，事件會在控制台保留30天。`,attempt:`嘗試次數`,sentAfter:`傳送時間`,at1:`立即`,at2:`5分鐘後`,at3:`2小時後`,at4:`8小時後`,at5:`24小時後`,test:`在本機電腦測試`,testText:`這道指令會將測試事件轉發到你電腦上的本機伺服器。`,helpful:`這頁內容有幫助嗎？`,yes:`有幫助`,no:`沒幫助`,missing:`缺少了什麼內容？`,missingHint:`我想找的是…`,send:`傳送`,thanks:`感謝你的回饋`,state:`狀態`,stateLoading:`載入中`,stateMissing:`找不到`,stateFailed:`失敗`,missingTitle:`第3版沒有「更正請款單」`,missingText:`更正功能是在第4版加入的。`,openLatest:`在第4版開啟`,failedTitle:`無法載入此頁面`,failedText:`請檢查網路連線後再試一次。`,tryAgain:`重試`},code:{guide:`import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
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
      title: "簡介",
      lead: "直接從程式碼建立並寄出請款單，隨時掌握付款進度。",
    },
    {
      id: "quickstart",
      title: "快速入門",
      lead: "五分鐘內寄出第一張請款單給自己。測試模式下不會實際扣款。",
    },
    {
      id: "keys",
      title: "API金鑰",
      lead: "每次請求都必須附帶API金鑰。請分開保存測試用與正式環境的金鑰。",
    },
    {
      id: "create",
      title: "建立與傳送",
      lead: "先將請款單存成草稿，確認無誤後再透過電子郵件或連結寄出。",
    },
    {
      id: "correct",
      title: "更正請款單",
      lead: "已寄出的請款單無法修改。請改為開立參照原單的更正單。",
    },
    {
      id: "languages",
      title: "語言與格式",
      lead: "請款單會依客戶的語言印製，並採用當地的日期與數字格式。",
    },
    {
      id: "logo",
      title: "公司標誌",
      lead: "上傳一次標誌，之後新建立的請款單都會自動套用。",
    },
    {
      id: "receive",
      title: "接收Webhook",
      lead: "客戶一完成付款，我們就會立即呼叫你的伺服器，無須自行輪詢。",
    },
    {
      id: "events",
      title: "事件類型",
      lead: "從invoice.created到invoice.paid的所有通知事件。",
    },
    {
      id: "limits",
      title: "錯誤與速率限制",
      lead: "各個錯誤碼的意義，以及每分鐘可傳送的請求上限。",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "安裝函式庫" },
    { id: "endpoint", label: "新增接收端點" },
    { id: "verify", label: "驗證簽章" },
    { id: "answer", label: "於10秒內回應" },
    { id: "retries", label: "伺服器無法連線時" },
    { id: "test", label: "在本機電腦測試" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["立即", "5分鐘後", "2小時後"];
  return (
    <>
      <h2 id="install">安裝函式庫</h2>
      <p>函式庫會自動驗證簽章，而且沒有任何外部相依套件。</p>
      <CommandVersions
        label="套件管理工具"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">新增接收端點</h2>
      <ol>
        <li>在控制台開啟Webhook頁面，輸入以https開頭的網址。</li>
        <li>勾選需要的事件。多數團隊會從invoice.paid開始。</li>
        <li>將簽章密鑰複製到你的環境變數中。</li>
      </ol>
      <h2 id="verify">驗證簽章</h2>
      <p>每個請求皆附有簽章。若簽章不符，代表該請求並非由我們發出。</p>
      <CodeVersions
        label="程式語言"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="傳入原始請求內容">
        一旦框架解析過請求內容，簽章就會無法比對。
      </Notice>
      <h2 id="answer">於10秒內回應</h2>
      <p>請先回傳任一2xx狀態碼，再執行後續作業。回應過慢會視為失敗。</p>
      <h2 id="retries">伺服器無法連線時</h2>
      <p>
        我們會持續重試直到伺服器回應。最後一次嘗試後，事件會在控制台保留30天。
      </p>
      <ProseTable label="伺服器無法連線時">
        <thead>
          <tr>
            <th>嘗試次數</th>
            <th>傳送時間</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "8小時後", "24小時後"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">在本機電腦測試</h2>
      <p>這道指令會將測試事件轉發到你電腦上的本機伺服器。</p>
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
        <p style={{ margin: 0, lineHeight: "28px" }}>感謝你的回饋</p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              這頁內容有幫助嗎？
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="有幫助"
              badLabel="沒幫助"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="缺少了什麼內容？"
              placeholder="我想找的是…"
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
                  傳送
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
            <strong style={{ marginInlineEnd: "auto" }}>請款文件</strong>
            {isPhone ? (
              <IconButton
                label="搜尋"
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
                搜尋
              </Button>
            )}
            <Select
              label="版本"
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
            <Sidebar label="文件導覽" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="開始使用">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="請款單">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="PDF檔案">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="Webhook">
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
                        title="你正在閱讀第3版"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            前往第4版
                          </Button>
                        }
                      >
                        第4版會在24小時內持續重試。
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={["12月14日更新", "閱讀約4分鐘"]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="複製給AI"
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
        label="搜尋文件"
      >
        <Command>
          <CommandInput placeholder="搜尋文件" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="頁面">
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
            <CommandGroup heading="接收Webhook">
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "missing", label: "找不到" },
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
              title="無法載入此頁面"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  重試
                </Button>
              }
            >
              請檢查網路連線後再試一次。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FileX}
              title="第3版沒有「更正請款單」"
              description="更正功能是在第4版加入的。"
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  在第4版開啟
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};