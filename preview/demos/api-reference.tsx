import { Braces, KeyRound, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { CodeBlock } from "../../registry/ui/code-block";
import { CodeVersions } from "../../registry/ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { ContentTransition } from "../../registry/ui/content-transition";
import { CopyButton } from "../../registry/ui/copy-button";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { DescriptionList } from "../../registry/ui/metadata";
import { Notice } from "../../registry/ui/notice";
import { Page } from "../../registry/ui/page";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Surface } from "../../registry/ui/surface";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "APIリファレンス", zh: "API参考", en: "API reference" },
  group: "screens",
  topic: "reading",
};

export const texts = defineTexts({
  ja: {
    exampleEndpoint: "リクエストとレスポンスのあるエンドポイント",
    exampleOutcomes: "テストリクエストの結果",
    title: "請求書API",
    endpoint: "エンドポイント",
    createShort: "作成",
    getShort: "取得",
    listShort: "一覧",
    create: "請求書を作成する",
    createLead:
      "請求書を下書きとして保存します。まだ取引先には送信されません。",
    get: "請求書を取得する",
    getLead: "指定した請求書1件を現在の支払い状況とともに返します。",
    list: "請求書を一覧表示する",
    listLead: "請求書を新しい順で返します。",
    parameters: "パラメーター",
    required: "必須",
    fields: "フィールド",
    language: "プログラミング言語",
    copyPath: "パスをコピー",
    customer: "請求先となる取引先のIDです。",
    lines: "請求する明細です。指定した順番で印字されます。",
    description: "明細行の品目名です。200文字まで指定できます。",
    quantity: "小数点以下3桁まで指定できます。",
    unitPrice: "通貨の最小単位の整数です。日本円なら1240で1,240円を表します。",
    currency:
      "JPYなどの3文字コードです。省略するとアカウントの通貨が使われます。",
    due: "支払期限日です。省略すると送信から30日後になります。",
    reminder: "未払いのまま期限を過ぎたときに取引先へ催促を送ります。",
    daysAfter: "支払期限からの経過日数です。",
    copyTo: "控えを受け取るメールアドレスです。",
    id: "請求書のIDです。",
    expand: "IDだけでなく取引先の情報全体を返します。",
    status:
      "指定した状態のみに絞ります。draft、sent、paid、overdueが使えます。",
    limit: "一度に取得する件数です。1から100まで指定でき、既定値は20です。",
    after: "このIDの請求書よりあとの続きを取得します。",
    response: "レスポンス",
    sendTest: "テスト送信",
    sending: "送信中",
    testResult: (time: string) => `${time}でテスト応答`,
    created: "請求書を作成しました",
    createdText: "下書きを保存しました。準備ができたら送信してください。",
    found: "請求書を取得しました",
    foundText: "レスポンスには常に最新の状態が入ります。",
    listed: "請求書の一覧を取得しました",
    listedText: "has_moreがtrueの場合、続きの請求書があります。",
    invalid: "不正なフィールド",
    invalidText: "修正が必要なフィールド名がエラーに含まれます。",
    unauthorized: "APIキーが無効です",
    unauthorizedText: "APIキーが指定されていないか、すでに失効しています。",
    missing: "請求書が見つかりません",
    missingText: "テスト用のキーでは本番の請求書を参照できません。",
    limited: "リクエストが多すぎます",
    limitedText: "retry_afterの秒数だけ待ってから再試行してください。",
    outcome: "結果",
    outcomeSending: "送信中",
    outcomeCreated: "作成完了",
    outcomeRefused: "拒否",
    outcomeOffline: "応答なし",
    refusedText: "このテストキーは12月12日に失効しています。",
    newKey: "キーを新規作成",
    offline: "サーバーから応答がありません",
    offlineText: "請求書は作成されていません。そのまま安全に再送できます。",
    tryAgain: "再試行",
    currencyCode: "JPY",
    lineText: "導入ワークショップ2日間",
  },
  zh: {
    exampleEndpoint: "含请求与响应的接口",
    exampleOutcomes: "测试请求的结果",
    title: "账单API",
    endpoint: "接口",
    createShort: "创建",
    getShort: "查询",
    listShort: "列表",
    create: "创建账单",
    createLead: "将账单保存为草稿，此时还不会发送给客户。",
    get: "查询账单",
    getLead: "返回单张账单及其当前的付款状态。",
    list: "获取账单列表",
    listLead: "按创建时间倒序返回你的账单。",
    parameters: "参数",
    required: "必填",
    fields: "字段",
    language: "编程语言",
    copyPath: "复制路径",
    customer: "账单所属客户的ID。",
    lines: "收费明细行，按传入顺序打印。",
    description: "该行的说明文字，最多200个字符。",
    quantity: "最多支持三位小数。",
    unitPrice: "以币种的最小单位表示，例如1240代表12.40元。",
    currency: "三位字母代码，例如CNY。留空则使用账户默认币种。",
    due: "最后付款日期。留空则为发送后30天。",
    reminder: "账单逾期未付时向客户发送提醒。",
    daysAfter: "到期日之后的天数。",
    copyTo: "接收账单副本的电子邮箱。",
    id: "账单的ID。",
    expand: "返回完整的客户对象，而非仅返回ID。",
    status: "仅返回该状态的账单，可选draft、sent、paid或overdue。",
    limit: "单次返回条数，范围1至100，默认为20。",
    after: "从该ID的账单之后继续分页。",
    response: "响应",
    sendTest: "发送测试请求",
    sending: "发送中",
    testResult: (time: string) => `测试响应耗时${time}`,
    created: "账单已创建",
    createdText: "草稿已保存，准备好后即可发送。",
    found: "已找到账单",
    foundText: "响应中始终返回最新的付款状态。",
    listed: "已获取账单列表",
    listedText: "如果has_more为true，表示后面还有更多账单。",
    invalid: "字段无效",
    invalidText: "错误信息中会指明需要修正的字段。",
    unauthorized: "API密钥无效",
    unauthorizedText: "未提供密钥，或该密钥已被吊销。",
    missing: "未找到该账单",
    missingText: "测试密钥无法查看正式账单。",
    limited: "请求过于频繁",
    limitedText: "请按retry_after指定的秒数等待后再试。",
    outcome: "结果",
    outcomeSending: "发送中",
    outcomeCreated: "已创建",
    outcomeRefused: "已拒绝",
    outcomeOffline: "无响应",
    refusedText: "此测试密钥已于12月12日吊销。",
    newKey: "创建新密钥",
    offline: "服务器未响应",
    offlineText: "账单尚未创建，可以放心重新发送请求。",
    tryAgain: "重试",
    currencyCode: "CNY",
    lineText: "两日技术培训工作坊",
  },
  en: {
    exampleEndpoint: "Endpoint with request and response",
    exampleOutcomes: "Outcomes of a test request",
    title: "Invoices API",
    endpoint: "Endpoint",
    createShort: "Create",
    getShort: "Retrieve",
    listShort: "List",
    create: "Create an invoice",
    createLead:
      "Saves the invoice as a draft. Nothing is sent to the customer yet.",
    get: "Retrieve an invoice",
    getLead: "Returns one invoice with its current payment status.",
    list: "List invoices",
    listLead: "Returns your invoices, newest first.",
    parameters: "Parameters",
    required: "Required",
    fields: "Fields",
    language: "Programming language",
    copyPath: "Copy path",
    customer: "ID of the customer being billed.",
    lines: "Items you are charging for, in the order they print.",
    description: "Text shown on this line, up to 200 characters.",
    quantity: "Accepts up to three decimal places.",
    unitPrice:
      "Amount in the currency’s smallest unit, such as 1240 for $12.40.",
    currency:
      "Three-letter code such as USD. Defaults to your account currency.",
    due: "Last day to pay. Defaults to 30 days after sending.",
    reminder: "Sends a reminder if the invoice is still unpaid.",
    daysAfter: "Days after the due date.",
    copyTo: "Email address that receives a copy.",
    id: "ID of the invoice.",
    expand: "Returns the full customer object instead of only its ID.",
    status:
      "Returns only invoices in this status: draft, sent, paid, or overdue.",
    limit: "Number of invoices to return, from 1 to 100. Defaults to 20.",
    after: "Continues after the invoice with this ID.",
    response: "Response",
    sendTest: "Send test",
    sending: "Sending",
    testResult: (time: string) => `Test response in ${time}`,
    created: "Invoice created",
    createdText: "The draft is saved. Send it when you are ready.",
    found: "Invoice found",
    foundText: "The response always shows the current status.",
    listed: "Invoices listed",
    listedText: "If has_more is true, more invoices follow.",
    invalid: "Invalid field",
    invalidText: "The error names the field to fix.",
    unauthorized: "API key rejected",
    unauthorizedText: "The key is missing or has been revoked.",
    missing: "Invoice not found",
    missingText: "Test keys cannot read live invoices.",
    limited: "Too many requests",
    limitedText: "Wait for the seconds in retry_after, then try again.",
    outcome: "Outcome",
    outcomeSending: "Sending",
    outcomeCreated: "Created",
    outcomeRefused: "Refused",
    outcomeOffline: "No response",
    refusedText: "This test key was revoked on December 12.",
    newKey: "Create new key",
    offline: "The server did not respond",
    offlineText:
      "No invoice was created. You can safely send the request again.",
    tryAgain: "Try again",
    currencyCode: "USD",
    lineText: "Two-day design workshop",
  },
});

const address = "https://api.example.com/v4";

type EndpointId = "create" | "get" | "list";

interface Parameter {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly text: string;
  readonly fields?: readonly Parameter[];
}

interface Answer {
  readonly status: string;
  readonly tone: BadgeTone;
  readonly title: string;
  readonly text: string;
  readonly body: string;
}

interface Endpoint {
  readonly id: EndpointId;
  readonly method: string;
  readonly path: string;
  readonly title: string;
  readonly lead: string;
  readonly parameters: readonly Parameter[];
  readonly curl: string;
  readonly typescript: string;
  readonly python: string;
  readonly answers: readonly Answer[];
}

const inLines = (value: unknown) => JSON.stringify(value, null, 2);

function useEndpoints(): readonly Endpoint[] {
  const t = useTexts(texts);
  const invoice = {
    id: "inv_1042",
    status: "draft",
    customer: "cus_4182",
    currency: t.currencyCode,
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: t.unauthorized,
    text: t.unauthorizedText,
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: t.invalid,
    text: t.invalidText,
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: t.limited,
    text: t.limitedText,
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: t.create,
      lead: t.createLead,
      parameters: [
        { name: "customer", type: "string", required: true, text: t.customer },
        {
          name: "lines",
          type: "array",
          required: true,
          text: t.lines,
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: t.description,
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: t.unitPrice,
            },
            { name: "quantity", type: "number", text: t.quantity },
          ],
        },
        { name: "currency", type: "string", text: t.currency },
        { name: "due_on", type: "date", text: t.due },
        {
          name: "reminder",
          type: "object",
          text: t.reminder,
          fields: [
            { name: "days_after", type: "integer", text: t.daysAfter },
            { name: "copy_to", type: "string", text: t.copyTo },
          ],
        },
      ],
      curl: `curl ${address}/invoices \\
  -H "Authorization: Bearer $API_KEY" \\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "${t.lineText}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'`,
      typescript: `await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "${t.lineText}",
    unitPrice: 124000,
    quantity: 2,
  }],
});`,
      python: `client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "${t.lineText}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: t.created,
          text: t.createdText,
          body: inLines(invoice),
        },
        invalid("lines[0].unit_price"),
        unauthorized,
        limited,
      ],
    },
    {
      id: "get",
      method: "GET",
      path: "/invoices/{id}",
      title: t.get,
      lead: t.getLead,
      parameters: [
        { name: "id", type: "string", required: true, text: t.id },
        { name: "expand", type: "boolean", text: t.expand },
      ],
      curl: `curl ${address}/invoices/inv_1042 \\
  -H "Authorization: Bearer $API_KEY"`,
      typescript: `await client.invoices.get("inv_1042");`,
      python: `client.invoices.get("inv_1042")`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: t.found,
          text: t.foundText,
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: t.missing,
          text: t.missingText,
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: t.list,
      lead: t.listLead,
      parameters: [
        { name: "status", type: "string", text: t.status },
        { name: "limit", type: "integer", text: t.limit },
        { name: "after", type: "string", text: t.after },
      ],
      curl: `curl "${address}/invoices?status=overdue" \\
  -H "Authorization: Bearer $API_KEY"`,
      typescript: `await client.invoices.list({
  status: "overdue",
});`,
      python: `client.invoices.list(status="overdue")`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: t.listed,
          text: t.listedText,
          body: inLines({
            has_more: true,
            invoices: [
              { id: "inv_1038", total: 86000 },
              { id: "inv_1031", total: 412000 },
            ],
          }),
        },
        invalid("status"),
        unauthorized,
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

function Parameters({
  parameters,
}: {
  readonly parameters: readonly Parameter[];
}) {
  const t = useTexts(texts);
  return (
    <DescriptionList
      layout="stacked"
      items={parameters.map(({ name, type, required, text, fields }) => [
        name,
        fields === undefined ? (
          text
        ) : (
          <>
            {text}
            <Collapsible defaultOpen={name === "lines"}>
              <CollapsibleTrigger trailing={fields.length}>
                {t.fields}
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>{t.required}</Badge>}
        </>,
      ])}
    />
  );
}

function AnswerText({ tone, title, text }: Omit<Answer, "status" | "body">) {
  return (
    <div style={{ ...column, gap: "var(--space-2)", alignItems: "start" }}>
      <Badge tone={tone}>{title}</Badge>
      <span
        style={{
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

function RequestAndAnswer({ endpoint }: { readonly endpoint: Endpoint }) {
  const t = useTexts(texts);
  const [status, setStatus] = useState(endpoint.answers[0]!.status);
  const [isSending, setIsSending] = useState(false);
  const [took, setTook] = useState<number>();
  const answer = endpoint.answers.find((each) => each.status === status)!;
  const send = async () => {
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsSending(false);
    setStatus(endpoint.answers[0]!.status);
    setTook(148 + Math.round(Math.random() * 60));
  };
  return (
    <div style={column}>
      <CodeVersions
        label={t.language}
        storageKey="code-language"
        versions={[
          { value: "curl", label: "cURL", code: endpoint.curl },
          {
            value: "typescript",
            label: "TypeScript",
            code: endpoint.typescript,
          },
          { value: "python", label: "Python", code: endpoint.python },
        ]}
      />
      <FeedbackButton
        tone="primary"
        feedback={isSending ? "working" : "idle"}
        workingLabel={t.sending}
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        {t.sendTest}
      </FeedbackButton>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          marginTop: "var(--space-4)",
        }}
      >
        <h2 style={heading}>{t.response}</h2>
        <SegmentedControl
          label={t.response}
          size="compact"
          options={endpoint.answers.map((each) => ({
            value: each.status,
            label: each.status,
          }))}
          value={status}
          onValueChange={(next) => {
            setStatus(next);
            setTook(undefined);
          }}
        />
      </div>
      <ContentTransition value={`${status} ${took ?? ""}`}>
        <div style={column}>
          <AnswerText {...answer} />
          <CodeBlock
            fileName={
              took === undefined ? undefined : t.testResult(`${took} ms`)
            }
            label={t.response}
            code={answer.body}
          />
        </div>
      </ContentTransition>
    </div>
  );
}

function EndpointPage() {
  const t = useTexts(texts);
  const endpoints = useEndpoints();
  const [chosen, setChosen] = useState<EndpointId>("create");
  const endpoint = endpoints.find(({ id }) => id === chosen)!;
  const isPhone = useNarrow(600);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-4) var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
            }}
          >
            <Icon icon={Braces} size={20} />
            {t.title}
          </strong>
          <SegmentedControl
            label={t.endpoint}
            options={[
              { value: "create", label: t.createShort },
              { value: "get", label: t.getShort },
              { value: "list", label: t.listShort },
            ]}
            value={chosen}
            onValueChange={setChosen}
          />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            overflow: "clip",
            margin: "0 var(--space-4) var(--space-4)",
          }}
        >
          <ScrollArea key={chosen} style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "var(--space-16) var(--space-12)",
                // The scroll bar has its own 16 px at the end.
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12) var(--space-4) var(--space-12) var(--space-12)",
              }}
            >
              <div style={column}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-4)",
                  }}
                >
                  <Badge leading={null}>{endpoint.method}</Badge>
                  <code style={{ overflowWrap: "anywhere" }}>
                    {endpoint.path}
                  </code>
                  <CopyButton
                    text={`${address}${endpoint.path}`}
                    label={t.copyPath}
                  />
                </div>
                <div>
                  <h1
                    style={{
                      ...heading,
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                    }}
                  >
                    {endpoint.title}
                  </h1>
                  <p style={{ margin: "var(--space-3) 0 0" }}>
                    {endpoint.lead}
                  </p>
                </div>
                <h2 style={{ ...heading, marginTop: "var(--space-4)" }}>
                  {t.parameters}
                </h2>
                <Parameters parameters={endpoint.parameters} />
              </div>
              <RequestAndAnswer endpoint={endpoint} />
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}

type Outcome = "sending" | "created" | "refused" | "offline";

function Outcomes() {
  const t = useTexts(texts);
  const [outcome, setOutcome] = useState<Outcome>("refused");
  // Only a press on the button brings an answer; the state chosen by hand stays.
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const send = () => {
    setOutcome("sending");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("created"), 1600);
  };
  const results: Readonly<Record<Outcome, ReactNode>> = {
    sending: null,
    created: (
      <div style={column}>
        <Notice tone="success" title={t.created}>
          {t.createdText}
        </Notice>
        <CodeBlock
          label={t.response}
          code={`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}`}
        />
      </div>
    ),
    refused: (
      <Notice
        tone="danger"
        title={t.unauthorized}
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            {t.newKey}
          </Button>
        }
      >
        {t.refusedText}
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title={t.offline}>
        {t.offlineText}
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label={t.outcome}
        widths="own"
        options={[
          { value: "sending", label: t.outcomeSending },
          { value: "created", label: t.outcomeCreated },
          { value: "refused", label: t.outcomeRefused },
          { value: "offline", label: t.outcomeOffline },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>{t.create}</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel={t.sending}
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? t.tryAgain : t.sendTest}
        </FeedbackButton>
        <ContentTransition
          value={outcome}
          loading={outcome === "sending"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
            </SkeletonGroup>
          }
        >
          {results[outcome]}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function ApiReferenceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleEndpoint} flush of={EndpointPage} />
      <Example title={t.exampleOutcomes} ground="desk" of={Outcomes} />
    </Examples>
  );
}
