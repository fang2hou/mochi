import { ArrowLeft, ArrowRight, BookOpen, FileX, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { ButtonPair } from "../../registry/ui/button-pair";
import { Card } from "../../registry/ui/card";
import { CodeCommand } from "../../registry/ui/code-block";
import { CodeVersions, CommandVersions } from "../../registry/ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../registry/ui/command";
import { ContentTransition } from "../../registry/ui/content-transition";
import { CopyButton } from "../../registry/ui/copy-button";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner, Notice } from "../../registry/ui/notice";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { Shortcut } from "../../registry/ui/kbd";
import { MessageRating, type Rating } from "../../registry/ui/message";
import { InlineMeta } from "../../registry/ui/metadata";
import { Page } from "../../registry/ui/page";
import { PageContents } from "../../registry/ui/page-contents";
import { Prose, ProseTable } from "../../registry/ui/prose";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import { Select } from "../../registry/ui/select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Surface } from "../../registry/ui/surface";
import { Textarea } from "../../registry/ui/textarea";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ガイド", zh: "指南", en: "Guide" },
  group: "screens",
  topic: "reading",
};

export const texts = defineTexts({
  ja: {
    exampleGuide: "ナビゲーションと検索つきのガイド",
    exampleStates: "読み込み中、未掲載、失敗",
    docs: "請求ドキュメント",
    navigation: "ドキュメント",
    search: "検索",
    searchDocs: "ドキュメントを検索",
    pages: "ページ",
    version: "バージョン",
    copyPage: "AI用にコピー",
    updated: "12月14日更新",
    minutes: "読了約4分",
    oldTitle: "バージョン3を表示しています",
    oldText: "バージョン4では丸1日かけて再送します。",
    toLatest: "バージョン4へ",
    start: "はじめに",
    intro: "概要",
    introLead: "請求書の作成や送信、入金確認までをコードから行えます。",
    quickstart: "クイックスタート",
    quickstartLead:
      "5分ほどで最初の請求書を自分宛てに送れます。テスト環境では決済されません。",
    keys: "APIキー",
    keysLead:
      "すべてのリクエストにAPIキーが必要です。テスト用と本番用を分けて管理します。",
    invoices: "請求書",
    create: "作成と送信",
    createLead:
      "請求書を下書きとして用意し、内容を確認してからメールやリンクで送ります。",
    correct: "請求書の訂正",
    correctLead:
      "送信済みの請求書は変更できません。元の請求書を参照する訂正を発行します。",
    files: "PDFファイル",
    languages: "言語と表記",
    languagesLead:
      "取引先の言語や日付、数値の書式に合わせて請求書を作成します。",
    logo: "ロゴの設定",
    logoLead: "一度ロゴを登録すると、以降の新しい請求書すべてに入ります。",
    webhooks: "Webhook",
    receive: "Webhookの受信",
    events: "イベント一覧",
    eventsLead:
      "invoice.createdからinvoice.paidまで、送信される全イベントです。",
    limits: "エラーと上限",
    limitsLead:
      "各エラーコードの意味と、1分あたりのリクエスト上限について説明します。",
    receiveLead:
      "請求書が支払われた瞬間にサーバーへ通知するため、ポーリングは不要です。",
    install: "ライブラリの導入",
    installText:
      "ライブラリが署名を自動で検証します。外部への依存はありません。",
    endpoint: "エンドポイントの登録",
    step1: "ダッシュボードのWebhookを開き、httpsで始まるURLを入力します。",
    step2: "必要なイベントを選びます。多くのチームはinvoice.paidから始めます。",
    step3: "署名シークレットを環境変数にコピーします。",
    verify: "署名の検証",
    verifyText:
      "すべてのリクエストに署名が付きます。一致しない場合は当サービスからの通知ではありません。",
    language: "プログラミング言語",
    manager: "パッケージ管理",
    rawTitle: "生のボディをそのまま渡す",
    rawText:
      "フレームワークがボディを解析したあとでは署名が一致しなくなります。",
    answer: "10秒以内に応答する",
    answerText:
      "先に2xxステータスを返し、処理はそのあとで行います。応答が遅いと失敗扱いになります。",
    retries: "サーバーが応答しないとき",
    retriesText:
      "応答があるまで再送します。最後の試行を終えたイベントは30日間ダッシュボードに残ります。",
    attempt: "試行",
    sentAfter: "送信時期",
    at1: "即時",
    at2: "5分後",
    at3: "2時間後",
    at4: "8時間後",
    at5: "24時間後",
    test: "手元の環境で試す",
    testText: "このコマンドで手元のサーバーへテストイベントを転送できます。",
    helpful: "このページは役に立ちましたか？",
    yes: "役に立った",
    no: "解決しない",
    missing: "どのような情報が必要ですか？",
    missingHint: "探していた内容…",
    send: "送信",
    thanks: "ご意見ありがとうございます",
    state: "状態",
    stateLoading: "読み込み中",
    stateMissing: "未掲載",
    stateFailed: "失敗",
    missingTitle: "「請求書の訂正」はバージョン3にありません",
    missingText: "訂正機能はバージョン4で追加されました。",
    openLatest: "バージョン4で開く",
    failedTitle: "ページを読み込めませんでした",
    failedText: "通信環境を確認してから、もう一度お試しください。",
    tryAgain: "再試行",
  },
  zh: {
    exampleGuide: "带导航与搜索的指南",
    exampleStates: "加载中、缺失、失败",
    docs: "账单文档",
    navigation: "文档导航",
    search: "搜索",
    searchDocs: "搜索文档",
    pages: "页面",
    version: "版本",
    copyPage: "复制给AI",
    updated: "12月14日更新",
    minutes: "阅读约4分钟",
    oldTitle: "当前为第3版文档",
    oldText: "第4版支持在24小时内持续重试。",
    toLatest: "前往第4版",
    start: "快速上手",
    intro: "简介",
    introLead: "通过代码即可创建并发送账单，实时掌握付款状态。",
    quickstart: "快速开始",
    quickstartLead: "五分钟内向自己发送第一张账单。测试模式下不会产生扣款。",
    keys: "API密钥",
    keysLead: "每次请求都需携带API密钥。请分别准备测试密钥和正式密钥。",
    invoices: "账单",
    create: "创建与发送",
    createLead: "先将账单存为草稿，核对无误后再通过邮件或链接发送。",
    correct: "更正账单",
    correctLead: "已发送的账单不可更改。请改为签发关联原账单的更正单。",
    files: "PDF文件",
    languages: "多语言",
    languagesLead: "账单按客户的语言打印，并采用当地的日期与数字格式。",
    logo: "企业标志",
    logoLead: "上传一次标志，此后新建的每张账单都会自动印上。",
    webhooks: "Webhook",
    receive: "接收Webhook",
    events: "事件类型",
    eventsLead: "涵盖从invoice.created到invoice.paid的全部事件。",
    limits: "错误与限额",
    limitsLead: "说明各错误码的含义，以及每分钟允许发送的请求数。",
    receiveLead: "账单一经付款，我们立即通知你的服务器，无需轮询。",
    install: "安装库",
    installText: "官方库会自动校验签名，且没有任何外部依赖。",
    endpoint: "添加接收地址",
    step1: "打开控制台中的Webhook页面，输入以https开头的地址。",
    step2: "选择所需的事件。多数团队从invoice.paid开始。",
    step3: "将签名密钥复制到环境变量中。",
    verify: "校验签名",
    verifyText: "每次请求均附带签名。如果签名不匹配，说明请求并非来自我们。",
    language: "编程语言",
    manager: "包管理器",
    rawTitle: "传入原始请求体",
    rawText: "一旦框架解析了请求体，签名将无法匹配。",
    answer: "10秒内响应",
    answerText: "请先返回任意2xx状态码，再执行后续处理。响应超时会视为失败。",
    retries: "服务器故障时",
    retriesText:
      "我们会持续重试直至服务器响应。最后一次尝试后，事件会在控制台保留30天。",
    attempt: "次数",
    sentAfter: "发送时机",
    at1: "立即",
    at2: "5分钟后",
    at3: "2小时后",
    at4: "8小时后",
    at5: "24小时后",
    test: "在本地电脑测试",
    testText: "此命令会将测试事件转发到你电脑上的本地服务器。",
    helpful: "这篇文档有帮助吗？",
    yes: "有帮助",
    no: "没帮助",
    missing: "缺少哪些内容？",
    missingHint: "我想查找…",
    send: "发送",
    thanks: "感谢你的反馈",
    state: "状态",
    stateLoading: "加载中",
    stateMissing: "缺失",
    stateFailed: "失败",
    missingTitle: "第3版中没有“更正账单”",
    missingText: "账单更正功能是在第4版中新增的。",
    openLatest: "在第4版打开",
    failedTitle: "页面加载失败",
    failedText: "请检查网络连接后再试一次。",
    tryAgain: "重试",
  },
  en: {
    exampleGuide: "Guide with navigation and search",
    exampleStates: "Loading, missing, failed",
    docs: "Invoicing docs",
    navigation: "Documentation",
    search: "Search",
    searchDocs: "Search the docs",
    pages: "Pages",
    version: "Version",
    copyPage: "Copy for AI",
    updated: "Updated December 14",
    minutes: "4 min read",
    oldTitle: "You are reading version 3",
    oldText: "Version 4 keeps retrying for a full day.",
    toLatest: "See version 4",
    start: "Get started",
    intro: "Introduction",
    introLead:
      "Create invoices, send them, and see when they are paid from your own code.",
    quickstart: "Quickstart",
    quickstartLead:
      "Send yourself a first invoice in five minutes. Nothing is charged in test mode.",
    keys: "API keys",
    keysLead:
      "Every request carries a key. Keep one for testing and one for live invoices.",
    invoices: "Invoices",
    create: "Create and send",
    createLead:
      "Save an invoice as a draft, check it, then send it by email or as a link.",
    correct: "Correct an invoice",
    correctLead:
      "A sent invoice never changes. Issue a correction that refers to it instead.",
    files: "PDF files",
    languages: "Languages",
    languagesLead:
      "Each invoice uses the customer’s language, date format, and number format.",
    logo: "Your logo",
    logoLead: "Upload a logo once and it appears on every new invoice.",
    webhooks: "Webhooks",
    receive: "Receive webhooks",
    events: "Event types",
    eventsLead: "Every event we send, from invoice.created to invoice.paid.",
    limits: "Errors and limits",
    limitsLead:
      "What each error code means, and how many requests you can send per minute.",
    receiveLead:
      "We call your server the moment an invoice is paid, so you never have to poll.",
    install: "Install the library",
    installText:
      "The library verifies signatures for you and has no dependencies.",
    endpoint: "Add an endpoint",
    step1:
      "Open Webhooks in your dashboard and enter an address that starts with https.",
    step2: "Choose the events you need. Most teams start with invoice.paid.",
    step3: "Copy the signing secret into your environment variables.",
    verify: "Verify the signature",
    verifyText:
      "Every request is signed. If the signature does not match, the request did not come from us.",
    language: "Programming language",
    manager: "Package manager",
    rawTitle: "Pass the raw body",
    rawText:
      "Once a framework parses the body, the signature no longer matches.",
    answer: "Reply within 10 seconds",
    answerText:
      "Return any 2xx status first and do the work afterward. Slow replies count as failed.",
    retries: "When your server is down",
    retriesText:
      "We keep trying until your server replies. After the last attempt, the event stays in your dashboard for 30 days.",
    attempt: "Attempt",
    sentAfter: "Sent",
    at1: "Right away",
    at2: "After 5 minutes",
    at3: "After 2 hours",
    at4: "After 8 hours",
    at5: "After 24 hours",
    test: "Test on your computer",
    testText:
      "This command forwards test events to a local server on your computer.",
    helpful: "Was this page helpful?",
    yes: "Helpful",
    no: "Not helpful",
    missing: "What was missing?",
    missingHint: "I was looking for…",
    send: "Send",
    thanks: "Thank you for your feedback",
    state: "State",
    stateLoading: "Loading",
    stateMissing: "Missing",
    stateFailed: "Failed",
    missingTitle: "“Correct an invoice” is not in version 3",
    missingText: "Corrections were added in version 4.",
    openLatest: "Open version 4",
    failedTitle: "Could not load this page",
    failedText: "Check your connection and try again.",
    tryAgain: "Try again",
  },
});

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
    code: `import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});`,
  },
  {
    value: "python",
    label: "Python",
    code: `from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204`,
  },
  {
    value: "go",
    label: "Go",
    code: `func webhooks(w http.ResponseWriter, r *http.Request) {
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
}`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

// What this page has no text for yet has its first sentence alone.
function useGuidePages() {
  const t = useTexts(texts);
  return [
    { id: "intro", title: t.intro, lead: t.introLead },
    { id: "quickstart", title: t.quickstart, lead: t.quickstartLead },
    { id: "keys", title: t.keys, lead: t.keysLead },
    { id: "create", title: t.create, lead: t.createLead },
    { id: "correct", title: t.correct, lead: t.correctLead },
    { id: "languages", title: t.languages, lead: t.languagesLead },
    { id: "logo", title: t.logo, lead: t.logoLead },
    { id: "receive", title: t.receive, lead: t.receiveLead },
    { id: "events", title: t.events, lead: t.eventsLead },
    { id: "limits", title: t.limits, lead: t.limitsLead },
  ];
}

function useSections() {
  const t = useTexts(texts);
  return [
    { id: "install", label: t.install },
    { id: "endpoint", label: t.endpoint },
    { id: "verify", label: t.verify },
    { id: "answer", label: t.answer },
    { id: "retries", label: t.retries },
    { id: "test", label: t.test },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const t = useTexts(texts);
  const attempts = [t.at1, t.at2, t.at3];
  return (
    <>
      <h2 id="install">{t.install}</h2>
      <p>{t.installText}</p>
      <CommandVersions
        label={t.manager}
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">{t.endpoint}</h2>
      <ol>
        <li>{t.step1}</li>
        <li>{t.step2}</li>
        <li>{t.step3}</li>
      </ol>
      <h2 id="verify">{t.verify}</h2>
      <p>{t.verifyText}</p>
      <CodeVersions
        label={t.language}
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title={t.rawTitle}>
        {t.rawText}
      </Notice>
      <h2 id="answer">{t.answer}</h2>
      <p>{t.answerText}</p>
      <h2 id="retries">{t.retries}</h2>
      <p>{t.retriesText}</p>
      <ProseTable label={t.retries}>
        <thead>
          <tr>
            <th>{t.attempt}</th>
            <th>{t.sentAfter}</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4" ? [...attempts, t.at4, t.at5] : attempts).map(
            (after, index) => (
              <tr key={after}>
                <th scope="row">{index + 1}</th>
                <td>{after}</td>
              </tr>
            ),
          )}
        </tbody>
      </ProseTable>
      <h2 id="test">{t.test}</h2>
      <p>{t.testText}</p>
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
  const t = useTexts(texts);
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>{t.thanks}</p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>{t.helpful}</strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel={t.yes}
              badLabel={t.no}
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label={t.missing}
              placeholder={t.missingHint}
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
                  {t.send}
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

function Guide() {
  const t = useTexts(texts);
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
            <strong style={{ marginInlineEnd: "auto" }}>{t.docs}</strong>
            {isPhone ? (
              <IconButton
                label={t.search}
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
                {t.search}
              </Button>
            )}
            <Select
              label={t.version}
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
            <Sidebar label={t.navigation} style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading={t.start}>
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label={t.invoices}>
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label={t.files}>
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label={t.webhooks}>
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
                      : `${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)`,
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
                        title={t.oldTitle}
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            {t.toLatest}
                          </Button>
                        }
                      >
                        {t.oldText}
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={[t.updated, t.minutes]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label={t.copyPage}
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
        label={t.searchDocs}
      >
        <Command>
          <CommandInput placeholder={t.searchDocs} />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading={t.pages}>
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
            <CommandGroup heading={t.receive}>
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
}

function BeforeTheText() {
  const t = useTexts(texts);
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
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "missing", label: t.stateMissing },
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
              title={t.failedTitle}
              actions={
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
          ) : (
            <EmptyState
              icon={FileX}
              title={t.missingTitle}
              description={t.missingText}
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  {t.openLatest}
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function GuideDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleGuide} flush of={Guide} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheText} />
    </Examples>
  );
}
