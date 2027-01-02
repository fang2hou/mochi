"use client";

import { Braces, Play } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "@/registry/mochi/ui/badge";
import { CodeBlock } from "@/registry/mochi/ui/code-block";
import { CodeVersions } from "@/registry/mochi/ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/mochi/ui/collapsible";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { CopyButton } from "@/registry/mochi/ui/copy-button";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { Page } from "@/registry/mochi/ui/page";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { Surface } from "@/registry/mochi/ui/surface";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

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
    currency: "USD",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "API key rejected",
    text: "The key is missing or has been revoked.",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "Invalid field",
    text: "The error names the field to fix.",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "Too many requests",
    text: "Wait for the seconds in retry_after, then try again.",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "Create an invoice",
      lead: "Saves the invoice as a draft. Nothing is sent to the customer yet.",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "ID of the customer being billed.",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "Items you are charging for, in the order they print.",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "Text shown on this line, up to 200 characters.",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "Amount in the currency’s smallest unit, such as 1240 for $12.40.",
            },
            {
              name: "quantity",
              type: "number",
              text: "Accepts up to three decimal places.",
            },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "Three-letter code such as USD. Defaults to your account currency.",
        },
        {
          name: "due_on",
          type: "date",
          text: "Last day to pay. Defaults to 30 days after sending.",
        },
        {
          name: "reminder",
          type: "object",
          text: "Sends a reminder if the invoice is still unpaid.",
          fields: [
            {
              name: "days_after",
              type: "integer",
              text: "Days after the due date.",
            },
            {
              name: "copy_to",
              type: "string",
              text: "Email address that receives a copy.",
            },
          ],
        },
      ],
      curl: `curl ${address}/invoices \\
  -H "Authorization: Bearer $API_KEY" \\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "${"Two-day design workshop"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'`,
      typescript: `await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "${"Two-day design workshop"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});`,
      python: `client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "${"Two-day design workshop"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "Invoice created",
          text: "The draft is saved. Send it when you are ready.",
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
      title: "Retrieve an invoice",
      lead: "Returns one invoice with its current payment status.",
      parameters: [
        {
          name: "id",
          type: "string",
          required: true,
          text: "ID of the invoice.",
        },
        {
          name: "expand",
          type: "boolean",
          text: "Returns the full customer object instead of only its ID.",
        },
      ],
      curl: `curl ${address}/invoices/inv_1042 \\
  -H "Authorization: Bearer $API_KEY"`,
      typescript: `await client.invoices.get("inv_1042");`,
      python: `client.invoices.get("inv_1042")`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "Invoice found",
          text: "The response always shows the current status.",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "Invoice not found",
          text: "Test keys cannot read live invoices.",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "List invoices",
      lead: "Returns your invoices, newest first.",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "Returns only invoices in this status: draft, sent, paid, or overdue.",
        },
        {
          name: "limit",
          type: "integer",
          text: "Number of invoices to return, from 1 to 100. Defaults to 20.",
        },
        {
          name: "after",
          type: "string",
          text: "Continues after the invoice with this ID.",
        },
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
          title: "Invoices listed",
          text: "If has_more is true, more invoices follow.",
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
                Fields
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>Required</Badge>}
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
        label="Programming language"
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
        workingLabel="Sending"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        Send test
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
        <h2 style={heading}>Response</h2>
        <SegmentedControl
          label="Response"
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
              took === undefined
                ? undefined
                : `Test response in ${`${took} ms`}`
            }
            label="Response"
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
            Invoices API
          </strong>
          <SegmentedControl
            label="Endpoint"
            options={[
              { value: "create", label: "Create" },
              { value: "get", label: "Retrieve" },
              { value: "list", label: "List" },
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
                    label="Copy path"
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
                  Parameters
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
