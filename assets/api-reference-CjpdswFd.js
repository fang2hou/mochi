var e={texts:{exampleEndpoint:`含請求與回應的端點`,exampleOutcomes:`測試請求的執行結果`,title:`請款單API`,endpoint:`端點`,createShort:`建立`,getShort:`查詢`,listShort:`列表`,create:`建立請款單`,createLead:`將請款單儲存為草稿，此時還不會寄給客戶。`,get:`查詢請款單`,getLead:`回傳單張請款單與目前的付款狀態。`,list:`列出請款單`,listLead:`由新到舊回傳你的請款單。`,parameters:`參數`,required:`必填`,fields:`欄位`,language:`程式語言`,copyPath:`複製路徑`,customer:`請款對象的客戶ID。`,lines:`收費明細項目，依傳入順序印製。`,description:`此明細行的品項說明，最多200個字元。`,quantity:`最多可包含三位小數。`,unitPrice:`以幣別的最小單位表示，例如124000代表NT$1,240。`,currency:`三碼英文幣別，例如TWD。若省略則採用帳戶預設幣別。`,due:`最後付款日。若省略則為寄出後30天。`,reminder:`逾期未付款時自動提醒客戶。`,daysAfter:`到期日過後的天數。`,copyTo:`接收請款單副本的電子郵件信箱。`,id:`請款單的ID。`,expand:`回傳完整的客戶資料，而非只有ID。`,status:`僅篩選此狀態的請款單，可為draft、sent、paid或overdue。`,limit:`單次回傳筆數，介於1到100之間，預設為20。`,after:`接續在此ID的請款單之後往後取得。`,response:`回應`,sendTest:`傳送測試請求`,sending:`傳送中`,testResult:e=>`測試回應耗時${e}`,created:`已建立請款單`,createdText:`草稿已儲存，準備好即可寄出。`,found:`已找到請款單`,foundText:`回應內容一律反映最新的付款狀態。`,listed:`已取得請款單列表`,listedText:`若has_more為true，代表後面還有請款單。`,invalid:`欄位無效`,invalidText:`錯誤訊息會指出需要修正的欄位名稱。`,unauthorized:`API金鑰不被接受`,unauthorizedText:`缺少金鑰，或該金鑰已被撤銷。`,missing:`找不到此請款單`,missingText:`測試金鑰無法讀取正式環境的請款單。`,limited:`請求過於頻繁`,limitedText:`請依retry_after指示的秒數等待後再試。`,outcome:`結果`,outcomeSending:`傳送中`,outcomeCreated:`已建立`,outcomeRefused:`已拒絕`,outcomeOffline:`無回應`,refusedText:`此測試金鑰已於12月12日撤銷。`,newKey:`建立新金鑰`,offline:`伺服器沒有回應`,offlineText:`請款單並未建立，你可以放心重新傳送請求。`,tryAgain:`重試`,currencyCode:`TWD`,lineText:`兩日實作工作坊`},code:{"endpoint-page":`import { Braces, Play } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { CodeBlock } from "./ui/code-block";
import { CodeVersions } from "./ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { useNarrow } from "./ui/use-narrow";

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
  const invoice = {
    id: "inv_1042",
    status: "draft",
    customer: "cus_4182",
    currency: "TWD",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "API金鑰不被接受",
    text: "缺少金鑰，或該金鑰已被撤銷。",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "欄位無效",
    text: "錯誤訊息會指出需要修正的欄位名稱。",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "請求過於頻繁",
    text: "請依retry_after指示的秒數等待後再試。",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "建立請款單",
      lead: "將請款單儲存為草稿，此時還不會寄給客戶。",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "請款對象的客戶ID。",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "收費明細項目，依傳入順序印製。",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "此明細行的品項說明，最多200個字元。",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "以幣別的最小單位表示，例如124000代表NT$1,240。",
            },
            { name: "quantity", type: "number", text: "最多可包含三位小數。" },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "三碼英文幣別，例如TWD。若省略則採用帳戶預設幣別。",
        },
        {
          name: "due_on",
          type: "date",
          text: "最後付款日。若省略則為寄出後30天。",
        },
        {
          name: "reminder",
          type: "object",
          text: "逾期未付款時自動提醒客戶。",
          fields: [
            { name: "days_after", type: "integer", text: "到期日過後的天數。" },
            {
              name: "copy_to",
              type: "string",
              text: "接收請款單副本的電子郵件信箱。",
            },
          ],
        },
      ],
      curl: \`curl \${address}/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "\${"兩日實作工作坊"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'\`,
      typescript: \`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "\${"兩日實作工作坊"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});\`,
      python: \`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "\${"兩日實作工作坊"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)\`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "已建立請款單",
          text: "草稿已儲存，準備好即可寄出。",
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
      title: "查詢請款單",
      lead: "回傳單張請款單與目前的付款狀態。",
      parameters: [
        { name: "id", type: "string", required: true, text: "請款單的ID。" },
        {
          name: "expand",
          type: "boolean",
          text: "回傳完整的客戶資料，而非只有ID。",
        },
      ],
      curl: \`curl \${address}/invoices/inv_1042 \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.get("inv_1042");\`,
      python: \`client.invoices.get("inv_1042")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "已找到請款單",
          text: "回應內容一律反映最新的付款狀態。",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "找不到此請款單",
          text: "測試金鑰無法讀取正式環境的請款單。",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "列出請款單",
      lead: "由新到舊回傳你的請款單。",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "僅篩選此狀態的請款單，可為draft、sent、paid或overdue。",
        },
        {
          name: "limit",
          type: "integer",
          text: "單次回傳筆數，介於1到100之間，預設為20。",
        },
        {
          name: "after",
          type: "string",
          text: "接續在此ID的請款單之後往後取得。",
        },
      ],
      curl: \`curl "\${address}/invoices?status=overdue" \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.list({
  status: "overdue",
});\`,
      python: \`client.invoices.list(status="overdue")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "已取得請款單列表",
          text: "若has_more為true，代表後面還有請款單。",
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
                欄位
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>必填</Badge>}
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
        label="程式語言"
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
        workingLabel="傳送中"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        傳送測試請求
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
        <h2 style={heading}>回應</h2>
        <SegmentedControl
          label="回應"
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
      <ContentTransition value={\`\${status} \${took ?? ""}\`}>
        <div style={column}>
          <AnswerText {...answer} />
          <CodeBlock
            fileName={
              took === undefined ? undefined : \`測試回應耗時\${\`\${took} ms\`}\`
            }
            label="回應"
            code={answer.body}
          />
        </div>
      </ContentTransition>
    </div>
  );
}

export function EndpointPage() {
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
            請款單API
          </strong>
          <SegmentedControl
            label="端點"
            options={[
              { value: "create", label: "建立" },
              { value: "get", label: "查詢" },
              { value: "list", label: "列表" },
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
                    text={\`\${address}\${endpoint.path}\`}
                    label="複製路徑"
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
                  參數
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
}`,outcomes:`import { KeyRound, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeBlock } from "./ui/code-block";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

type Outcome = "sending" | "created" | "refused" | "offline";

export function Outcomes() {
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
        <Notice tone="success" title="已建立請款單">
          草稿已儲存，準備好即可寄出。
        </Notice>
        <CodeBlock
          label="回應"
          code={\`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}\`}
        />
      </div>
    ),
    refused: (
      <Notice
        tone="danger"
        title="API金鑰不被接受"
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            建立新金鑰
          </Button>
        }
      >
        此測試金鑰已於12月12日撤銷。
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title="伺服器沒有回應">
        請款單並未建立，你可以放心重新傳送請求。
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="結果"
        widths="own"
        options={[
          { value: "sending", label: "傳送中" },
          { value: "created", label: "已建立" },
          { value: "refused", label: "已拒絕" },
          { value: "offline", label: "無回應" },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>建立請款單</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel="傳送中"
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? "重試" : "傳送測試請求"}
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
}`}};export{e as default};