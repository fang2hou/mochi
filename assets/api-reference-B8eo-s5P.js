var e={texts:{exampleEndpoint:`요청과 응답이 포함된 엔드포인트`,exampleOutcomes:`테스트 요청 결과`,title:`청구서 API`,endpoint:`엔드포인트`,createShort:`생성`,getShort:`조회`,listShort:`목록`,create:`청구서 생성`,createLead:`청구서를 초안으로 저장해요. 아직 고객에게 발송되지 않아요.`,get:`청구서 조회`,getLead:`청구서 한 건과 현재 결제 상태를 반환해요.`,list:`청구서 목록 조회`,listLead:`최신 청구서부터 순서대로 반환해요.`,parameters:`파라미터`,required:`필수`,fields:`필드`,language:`프로그래밍 언어`,copyPath:`경로 복사`,customer:`청구서를 받을 고객의 ID예요.`,lines:`청구할 항목 목록이며 전달한 순서대로 인쇄돼요.`,description:`항목에 표시할 설명으로 최대 200자까지 적을 수 있어요.`,quantity:`소수점 아래 세 자리까지 입력할 수 있어요.`,unitPrice:`통화의 최소 단위 정수예요. 원화는 1240이 1,240원이에요.`,currency:`KRW 같은 세 글자 통화 코드예요. 비워 두면 계정의 기본 통화를 써요.`,due:`결제 마감일이에요. 비워 두면 발송 후 30일로 설정돼요.`,reminder:`마감일까지 결제되지 않으면 고객에게 알림을 보내요.`,daysAfter:`마감일로부터 지난 일수예요.`,copyTo:`사본을 받아 볼 이메일 주소예요.`,id:`청구서의 ID예요.`,expand:`ID 대신 고객 전체 정보를 함께 반환해요.`,status:`지정한 상태의 청구서만 가져와요. draft, sent, paid, overdue 중 하나예요.`,limit:`한 번에 가져올 개수로 1부터 100까지 가능하며 기본값은 20이에요.`,after:`이 ID의 청구서 다음 항목부터 이어서 조회해요.`,response:`응답`,sendTest:`테스트 전송`,sending:`전송 중`,testResult:e=>`${e} 만에 테스트 응답 완료`,created:`청구서 생성됨`,createdText:`초안이 저장되었어요. 준비되면 발송하세요.`,found:`청구서 조회됨`,foundText:`응답에는 언제나 현재 결제 상태가 담겨요.`,listed:`청구서 목록 조회됨`,listedText:`has_more가 true이면 다음 청구서가 더 있어요.`,invalid:`잘못된 필드`,invalidText:`수정이 필요한 필드 이름을 오류 메시지에서 알려 줘요.`,unauthorized:`유효하지 않은 API 키`,unauthorizedText:`키가 빠졌거나 이미 폐기된 키예요.`,missing:`청구서를 찾을 수 없음`,missingText:`테스트 키로는 실제 청구서를 조회할 수 없어요.`,limited:`요청 한도 초과`,limitedText:`retry_after에 적힌 초만큼 기다린 뒤 다시 시도해 주세요.`,outcome:`결과`,outcomeSending:`전송 중`,outcomeCreated:`생성됨`,outcomeRefused:`거부됨`,outcomeOffline:`응답 없음`,refusedText:`이 테스트 키는 12월 12일에 폐기되었어요.`,newKey:`새 키 만들기`,offline:`서버가 응답하지 않아요`,offlineText:`청구서가 생성되지 않았으니 안심하고 다시 요청하셔도 돼요.`,tryAgain:`다시 시도`,currencyCode:`KRW`,lineText:`이틀 과정 실무 워크숍`},code:{"endpoint-page":`import { Braces, Play } from "lucide-react";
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
    currency: "KRW",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "유효하지 않은 API 키",
    text: "키가 빠졌거나 이미 폐기된 키예요.",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "잘못된 필드",
    text: "수정이 필요한 필드 이름을 오류 메시지에서 알려 줘요.",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "요청 한도 초과",
    text: "retry_after에 적힌 초만큼 기다린 뒤 다시 시도해 주세요.",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "청구서 생성",
      lead: "청구서를 초안으로 저장해요. 아직 고객에게 발송되지 않아요.",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "청구서를 받을 고객의 ID예요.",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "청구할 항목 목록이며 전달한 순서대로 인쇄돼요.",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "항목에 표시할 설명으로 최대 200자까지 적을 수 있어요.",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "통화의 최소 단위 정수예요. 원화는 1240이 1,240원이에요.",
            },
            {
              name: "quantity",
              type: "number",
              text: "소수점 아래 세 자리까지 입력할 수 있어요.",
            },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "KRW 같은 세 글자 통화 코드예요. 비워 두면 계정의 기본 통화를 써요.",
        },
        {
          name: "due_on",
          type: "date",
          text: "결제 마감일이에요. 비워 두면 발송 후 30일로 설정돼요.",
        },
        {
          name: "reminder",
          type: "object",
          text: "마감일까지 결제되지 않으면 고객에게 알림을 보내요.",
          fields: [
            {
              name: "days_after",
              type: "integer",
              text: "마감일로부터 지난 일수예요.",
            },
            {
              name: "copy_to",
              type: "string",
              text: "사본을 받아 볼 이메일 주소예요.",
            },
          ],
        },
      ],
      curl: \`curl \${address}/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "\${"이틀 과정 실무 워크숍"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'\`,
      typescript: \`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "\${"이틀 과정 실무 워크숍"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});\`,
      python: \`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "\${"이틀 과정 실무 워크숍"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)\`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "청구서 생성됨",
          text: "초안이 저장되었어요. 준비되면 발송하세요.",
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
      title: "청구서 조회",
      lead: "청구서 한 건과 현재 결제 상태를 반환해요.",
      parameters: [
        {
          name: "id",
          type: "string",
          required: true,
          text: "청구서의 ID예요.",
        },
        {
          name: "expand",
          type: "boolean",
          text: "ID 대신 고객 전체 정보를 함께 반환해요.",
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
          title: "청구서 조회됨",
          text: "응답에는 언제나 현재 결제 상태가 담겨요.",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "청구서를 찾을 수 없음",
          text: "테스트 키로는 실제 청구서를 조회할 수 없어요.",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "청구서 목록 조회",
      lead: "최신 청구서부터 순서대로 반환해요.",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "지정한 상태의 청구서만 가져와요. draft, sent, paid, overdue 중 하나예요.",
        },
        {
          name: "limit",
          type: "integer",
          text: "한 번에 가져올 개수로 1부터 100까지 가능하며 기본값은 20이에요.",
        },
        {
          name: "after",
          type: "string",
          text: "이 ID의 청구서 다음 항목부터 이어서 조회해요.",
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
          title: "청구서 목록 조회됨",
          text: "has_more가 true이면 다음 청구서가 더 있어요.",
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
                필드
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>필수</Badge>}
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
        label="프로그래밍 언어"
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
        workingLabel="전송 중"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        테스트 전송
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
        <h2 style={heading}>응답</h2>
        <SegmentedControl
          label="응답"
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
              took === undefined
                ? undefined
                : \`\${\`\${took} ms\`} 만에 테스트 응답 완료\`
            }
            label="응답"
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
            청구서 API
          </strong>
          <SegmentedControl
            label="엔드포인트"
            options={[
              { value: "create", label: "생성" },
              { value: "get", label: "조회" },
              { value: "list", label: "목록" },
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
                    label="경로 복사"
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
                  파라미터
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
        <Notice tone="success" title="청구서 생성됨">
          초안이 저장되었어요. 준비되면 발송하세요.
        </Notice>
        <CodeBlock
          label="응답"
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
        title="유효하지 않은 API 키"
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            새 키 만들기
          </Button>
        }
      >
        이 테스트 키는 12월 12일에 폐기되었어요.
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title="서버가 응답하지 않아요">
        청구서가 생성되지 않았으니 안심하고 다시 요청하셔도 돼요.
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="결과"
        widths="own"
        options={[
          { value: "sending", label: "전송 중" },
          { value: "created", label: "생성됨" },
          { value: "refused", label: "거부됨" },
          { value: "offline", label: "응답 없음" },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>청구서 생성</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel="전송 중"
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? "다시 시도" : "테스트 전송"}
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