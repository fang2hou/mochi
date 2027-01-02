var e={texts:{exampleReport:`四步驟完成差旅報帳`,exampleStates:`草稿、退回、未送出、已撥款`,title:`差旅費用報帳`,saved:`已儲存`,saving:`儲存中`,steps:`步驟`,trip:`行程`,costs:`費用`,receipts:`收據`,check:`確認`,purpose:`事由`,purposeValue:`春季商展`,place:`地點`,placeValue:`台中`,dates:`日期`,project:`專案`,projectHint:`選擇專案`,fair:`商展活動`,sales:`業務推廣`,hiring:`人才招募`,hotel:`住宿`,train:`高鐵與台鐵`,taxi:`計程車`,meal:`餐費`,other:`其他`,kind:`費用類別`,amountOf:e=>`${e}金額`,remove:e=>`移除${e}`,addCost:`新增費用`,total:`總計`,allCosts:`費用與收據`,attached:`已附收據`,lost:`收據遺失`,noReceipt:`收據遺失？`,hotelFile:`hotel-taichung.pdf`,trainFile:`thsr-ticket.pdf`,back:`上一步`,next:`繼續`,fixTitle:e=>`尚有 ${e} 個項目待補齊`,fixOne:`尚有 1 個項目待補齊`,needPurpose:`請輸入出差事由`,needPlace:`請輸入出差地點`,needAmount:e=>`請輸入${e}金額`,needReceipt:e=>`請附上${e}收據`,change:`變更`,changePart:e=>`變更${e}`,files:`檔案`,without:`無收據`,send:`送出報帳`,sentTitle:e=>`已送交${e}`,manager:`林志遠`,sentText:e=>`${e}將於 1月8日 前撥入你的帳戶。`,newReport:`新增報帳`,report:`台中春季商展`,state:`狀態`,stateDraft:`草稿`,stateReturned:`退回`,stateFailed:`未送出`,statePaid:`已撥款`,sent:`已送出`,approved:`已核准`,paid:`已撥款`,draftTitle:`已完成 4 個步驟中的 2 個`,draftText:`上次編輯為昨天 18:20。`,returnedTitle:e=>`${e}的提問`,returnedText:`飯店收據下方被裁掉了，可以麻煩重拍一張嗎？`,failedTitle:`報帳單未送出`,failedText:`目前處於離線狀態，所有內容已儲存在此裝置。`,paidTitle:e=>`已撥款 ${e}`,paidText:`已於 1月6日 入帳。`,goOn:`繼續填寫`,newPhoto:`重新拍攝`,tryAgain:`再試一次`,similar:`複製並新增`,currency:`TWD`,rate:30},code:{"expense-report":`import {
  BedDouble,
  CarTaxiFront,
  CircleCheckBig,
  type LucideIcon,
  Plus,
  ReceiptText,
  TrainFront,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Attachment } from "./ui/attachment";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { type DayRange } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { DatePicker } from "./ui/date-picker";
import { EmptyState } from "./ui/empty-state";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { FileDrop } from "./ui/file-drop";
import { Form, FormSubmit } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { Select } from "./ui/select";
import { StepTrack } from "./ui/step-track";
import { TextMorph } from "./ui/text-morph";
import { formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type Step = "trip" | "costs" | "receipts" | "check";

const order: readonly Step[] = ["trip", "costs", "receipts", "check"];

type Kind = "hotel" | "train" | "taxi" | "meal" | "other";

type Project = "fair" | "sales" | "hiring";

interface Cost {
  readonly id: number;
  readonly kind: Kind;
  readonly amount: number | null;
  readonly isLost?: boolean;
}

interface Receipt {
  readonly id: number;
  readonly cost: number | undefined;
  readonly name: string;
  readonly bytes: number;
  // From 0 to 100.
  readonly sent: number;
}

interface Report {
  readonly purpose: string;
  readonly place: string;
  readonly dates: DayRange;
  readonly project: Project | undefined;
  readonly costs: readonly Cost[];
  readonly receipts: readonly Receipt[];
}

interface Problem {
  // The id of the field it leads to.
  readonly field: string;
  readonly text: string;
}

function useKinds(): Readonly<Record<Kind, readonly [string, LucideIcon]>> {
  return {
    hotel: ["住宿", BedDouble],
    train: ["高鐵與台鐵", TrainFront],
    taxi: ["計程車", CarTaxiFront],
    meal: ["餐費", UtensilsCrossed],
    other: ["其他", ReceiptText],
  };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "TWD", locale, short: true });
}

const totalOf = (costs: readonly Cost[]) =>
  costs.reduce((sum, { amount }) => sum + (amount ?? 0), 0);

function useProblems({ purpose, place, project, costs, receipts }: Report) {
  const kinds = useKinds();
  const none: readonly Problem[] = [];
  return {
    trip: [
      purpose.trim() === "" && { field: "purpose", text: "請輸入出差事由" },
      place.trim() === "" && { field: "place", text: "請輸入出差地點" },
      project === undefined && { field: "project", text: "選擇專案" },
    ].filter((each) => each !== false),
    costs: costs
      .filter(({ amount }) => !amount)
      .map(({ id, kind }) => ({
        field: \`amount-\${id}\`,
        text: \`請輸入\${kinds[kind][0]}金額\`,
      })),
    receipts: costs
      .filter(
        ({ id, isLost }) =>
          !isLost && !receipts.some(({ cost }) => cost === id),
      )
      .map(({ id, kind }) => ({
        field: \`lost-\${id}\`,
        text: \`請附上\${kinds[kind][0]}收據\`,
      })),
    check: none,
  };
}

interface StepProps {
  readonly report: Report;
  readonly problems: readonly Problem[];
  readonly onChange: (change: Partial<Report>) => void;
}

const problemOf = (problems: readonly Problem[], field: string) =>
  problems.find((each) => each.field === field)?.text;

function Trip({ report, problems, onChange }: StepProps) {
  const isPhone = useNarrow(600);
  const purpose = problemOf(problems, "purpose");
  const place = problemOf(problems, "place");
  const project = problemOf(problems, "project");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: \`repeat(\${isPhone ? 1 : 2}, minmax(0, 1fr))\`,
        gap: "var(--space-2) var(--space-8)",
      }}
    >
      <Field invalid={purpose !== undefined}>
        <FieldLabel>事由</FieldLabel>
        <Input
          id="purpose"
          value={report.purpose}
          onChange={(event) => onChange({ purpose: event.target.value })}
        />
        <FieldMessage error={purpose} />
      </Field>
      <Field invalid={place !== undefined}>
        <FieldLabel>地點</FieldLabel>
        <Input
          id="place"
          value={report.place}
          onChange={(event) => onChange({ place: event.target.value })}
        />
        <FieldMessage error={place} />
      </Field>
      <Field>
        <FieldLabel>日期</FieldLabel>
        <DatePicker
          label="日期"
          mode="range"
          clearable={false}
          max="2026-12-18"
          value={report.dates}
          onValueChange={(dates) => onChange({ dates })}
        />
        <FieldMessage />
      </Field>
      <Field invalid={project !== undefined}>
        <FieldLabel>專案</FieldLabel>
        <div id="project">
          <Select<Project>
            label="專案"
            placeholder="選擇專案"
            options={[
              { value: "fair", label: "商展活動" },
              { value: "sales", label: "業務推廣" },
              { value: "hiring", label: "人才招募" },
            ]}
            value={report.project}
            onValueChange={(next) => onChange({ project: next })}
          />
        </div>
        <FieldMessage error={project} />
      </Field>
    </div>
  );
}

function Costs({ report, problems, onChange }: StepProps) {
  const isPhone = useNarrow(600);
  const kinds = useKinds();
  const money = useMoney();
  const nextId = useRef(100);
  const { costs } = report;
  const put = (id: number, change: Partial<Cost>) =>
    onChange({
      costs: costs.map((each) =>
        each.id === id ? { ...each, ...change } : each,
      ),
    });
  return (
    <div style={column}>
      <ul
        style={{
          display: "grid",
          gap: isPhone ? "var(--space-8)" : "var(--space-4)",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {costs.map(({ id, kind, amount }) => {
          const name = kinds[kind][0];
          return (
            <li
              key={id}
              style={{
                display: "grid",
                gridTemplateColumns: isPhone
                  ? "minmax(0, 1fr) auto"
                  : "minmax(0, 1fr) 168px auto",
                gap: "var(--space-4)",
              }}
            >
              <Select<Kind>
                label="費用類別"
                options={(Object.keys(kinds) as Kind[]).map((value) => ({
                  value,
                  label: kinds[value][0],
                  icon: kinds[value][1],
                }))}
                value={kind}
                onValueChange={(next) => put(id, { kind: next })}
                style={{ gridColumn: isPhone ? "1 / -1" : undefined }}
              />
              <Field
                invalid={problemOf(problems, \`amount-\${id}\`) !== undefined}
              >
                <NumberField
                  id={\`amount-\${id}\`}
                  label={\`\${name}金額\`}
                  min={0}
                  steppers={false}
                  format={{ style: "currency", currency: "TWD" }}
                  value={amount}
                  onValueChange={(next) => put(id, { amount: next })}
                />
              </Field>
              <IconButton
                label={\`移除\${name}\`}
                tone="plain"
                tooltipAlign="end"
                disabled={costs.length === 1}
                onClick={() =>
                  onChange({ costs: costs.filter((each) => each.id !== id) })
                }
              >
                <Icon icon={X} />
              </IconButton>
            </li>
          );
        })}
      </ul>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          leading={<Icon icon={Plus} />}
          onClick={() =>
            onChange({
              costs: [
                ...costs,
                { id: nextId.current++, kind: "meal", amount: null },
              ],
            })
          }
        >
          新增費用
        </Button>
        <span
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          <strong>總計</strong>
          <strong style={{ fontSize: "var(--text-title)" }}>
            <TextMorph text={money(totalOf(costs))} />
          </strong>
        </span>
      </div>
    </div>
  );
}

function Receipts({ report, onChange }: StepProps) {
  const kinds = useKinds();
  const money = useMoney();
  const nextId = useRef(100);
  const { costs, receipts } = report;
  const isSending = receipts.some(({ sent }) => sent < 100);
  // Stands in for the way to your server.
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setTimeout(
      () =>
        onChange({
          receipts: receipts.map((each) => ({
            ...each,
            sent: Math.min(each.sent + 20, 100),
          })),
        }),
      250,
    );
    return () => window.clearTimeout(timer);
  });
  // Each new file belongs to the next cost that has none.
  const take = (files: readonly File[]) => {
    const open = costs.filter(
      ({ id, isLost }) => !isLost && !receipts.some(({ cost }) => cost === id),
    );
    onChange({
      receipts: [
        ...receipts,
        ...files.map((file, index) => ({
          id: nextId.current++,
          cost: open[index]?.id,
          name: file.name,
          bytes: file.size,
          sent: 0,
        })),
      ],
    });
  };
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={take}
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              onChange({ receipts: receipts.filter((each) => each.id !== id) })
            }
          />
        ))}
      </FileDrop>
      <List
        aria-label="費用與收據"
        divided
        style={{ marginInline: "calc(var(--space-8) * -1)" }}
      >
        {costs.map((cost) => {
          const [name, icon] = kinds[cost.kind];
          const hasFile = receipts.some((each) => each.cost === cost.id);
          return (
            <ListItem key={cost.id}>
              <ListRow render={<div />}>
                <Icon icon={icon} sign />
                <ListText
                  title={name}
                  description={money(cost.amount ?? 0)}
                  status={
                    hasFile ? (
                      <Badge tone="success">已附收據</Badge>
                    ) : cost.isLost ? (
                      <Badge>收據遺失</Badge>
                    ) : (
                      <Button
                        id={\`lost-\${cost.id}\`}
                        tone="secondary"
                        size="compact"
                        onClick={() =>
                          onChange({
                            costs: costs.map((each) =>
                              each.id === cost.id
                                ? { ...each, isLost: true }
                                : each,
                            ),
                          })
                        }
                      >
                        收據遺失？
                      </Button>
                    )
                  }
                />
              </ListRow>
            </ListItem>
          );
        })}
      </List>
    </div>
  );
}

interface PartProps {
  readonly name: string;
  readonly onEdit: () => void;
  readonly children: ReactNode;
}

function Part({ name, onEdit, children }: PartProps) {
  return (
    <section style={{ ...column, gap: "var(--space-4)" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h3
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-heading)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          {name}
        </h3>
        <Button
          tone="ghost"
          size="compact"
          aria-label={\`變更\${name}\`}
          onClick={onEdit}
        >
          變更
        </Button>
      </div>
      {children}
    </section>
  );
}

interface CheckProps {
  readonly report: Report;
  readonly onEdit: (step: Step) => void;
}

function Check({ report, onEdit }: CheckProps) {
  const locale = useUiLocale();
  const kinds = useKinds();
  const money = useMoney();
  const { purpose, place, dates, project, costs, receipts } = report;
  const projects = { fair: "商展活動", sales: "業務推廣", hiring: "人才招募" };
  const lost = costs.filter(({ isLost }) => isLost);
  const time = (day: string) => new Date(\`\${day}T12:00\`).getTime();
  const list = new Intl.ListFormat(locale, { type: "unit" });
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <Part name="行程" onEdit={() => onEdit("trip")}>
        <DescriptionList
          items={[
            ["事由", purpose],
            ["地點", place],
            ["日期", formatDateRange(time(dates.from), time(dates.to), locale)],
            ["專案", project === undefined ? "" : projects[project]],
          ]}
        />
      </Part>
      <Part name="費用" onEdit={() => onEdit("costs")}>
        <OrderSummary
          items={[]}
          parts={costs.map(({ kind, amount }) => [
            kinds[kind][0],
            money(amount ?? 0),
          ])}
          total={money(totalOf(costs))}
        />
      </Part>
      <Part name="收據" onEdit={() => onEdit("receipts")}>
        <DescriptionList
          items={[
            ["檔案", list.format(receipts.map(({ name }) => name))],
            ...(lost.length === 0
              ? []
              : [
                  [
                    "無收據",
                    list.format(lost.map(({ kind }) => kinds[kind][0])),
                  ] as const,
                ]),
          ]}
        />
      </Part>
    </div>
  );
}

const bringIntoView = (element: HTMLElement | null) =>
  element?.scrollIntoView({ block: "nearest", behavior: "smooth" });

interface ProblemsProps {
  readonly problems: readonly Problem[];
}

function Problems({ problems }: ProblemsProps) {
  return (
    <Notice
      ref={bringIntoView}
      tone="danger"
      emphasis="strong"
      title={
        problems.length === 1
          ? "尚有 1 個項目待補齊"
          : \`尚有 \${String(problems.length)} 個項目待補齊\`
      }
    >
      <ul
        style={{
          display: "grid",
          justifyItems: "start",
          gap: "var(--space-2)",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {problems.map(({ field, text }) => (
          <li key={field}>
            <a
              href={\`#\${field}\`}
              style={{ color: "inherit" }}
              onClick={(event) => {
                event.preventDefault();
                const place = document.getElementById(field);
                (place?.querySelector("button") ?? place)?.focus();
              }}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </Notice>
  );
}

export function ExpenseReport() {
  const money = useMoney();
  const first: Report = {
    purpose: "春季商展",
    place: "台中",
    dates: { from: "2026-12-14", to: "2026-12-16" },
    project: "fair",
    costs: [
      { id: 1, kind: "hotel", amount: 268 * 30 },
      { id: 2, kind: "train", amount: 94 * 30 },
      { id: 3, kind: "taxi", amount: null },
    ],
    receipts: [
      { id: 1, cost: 1, name: "hotel-taichung.pdf", bytes: 248_000, sent: 100 },
      { id: 2, cost: 2, name: "thsr-ticket.pdf", bytes: 91_000, sent: 100 },
    ],
  };
  const [report, setReport] = useState(first);
  const [step, setStep] = useState<Step>("costs");
  const [reached, setReached] = useState<Step>("costs");
  const [isChecked, setIsChecked] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [saved, setSaved] = useState(report);
  const problems = useProblems(report);
  const shown = isChecked ? problems[step] : [];

  // Stands in for keeping it on your server after every change.
  useEffect(() => {
    const timer = window.setTimeout(() => setSaved(report), 700);
    return () => window.clearTimeout(timer);
  }, [report]);

  const go = (next: Step) => {
    setIsChecked(false);
    setStep(next);
    if (order.indexOf(next) > order.indexOf(reached)) setReached(next);
  };
  const goOn = async () => {
    if (problems[step].length > 0) {
      setIsChecked(true);
      return false;
    }
    if (step !== "check") {
      // Who came to change one thing goes back to the check.
      go(
        reached === "check"
          ? "check"
          : (order[order.indexOf(step) + 1] ?? "check"),
      );
      return false;
    }
    const wrong = order.find((each) => problems[each].length > 0);
    if (wrong !== undefined) {
      go(wrong);
      setIsChecked(true);
      return false;
    }
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1400);
    });
    window.setTimeout(() => setIsSent(true), 700);
    return undefined;
  };
  const part = {
    report,
    problems: shown,
    onChange: (change: Partial<Report>) =>
      setReport((now) => ({ ...now, ...change })),
  };
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              gap: "var(--space-12)",
              maxWidth: 640,
              marginInline: "auto",
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-12) 0 var(--space-12) var(--space-8)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "var(--space-8)",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: "var(--text-page)",
                  lineHeight: "var(--leading-page)",
                }}
              >
                差旅費用報帳
              </h2>
              <span
                role="status"
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                <TextMorph text={saved === report ? "已儲存" : "儲存中"} />
              </span>
            </div>
            {!isSent && (
              <StepTrack
                label="步驟"
                steps={[
                  { id: "trip", label: "行程" },
                  { id: "costs", label: "費用" },
                  { id: "receipts", label: "收據" },
                  { id: "check", label: "確認" },
                ]}
                current={step}
                reached={reached}
                onCurrentChange={(next) => go(next as Step)}
              />
            )}
            <Form onFormSubmit={goOn}>
              <Card>
                <ContentTransition value={isSent ? "sent" : step}>
                  {isSent ? (
                    <EmptyState
                      icon={CircleCheckBig}
                      title={\`已送交\${"林志遠"}\`}
                      description={\`\${money(totalOf(report.costs))}將於 1月8日 前撥入你的帳戶。\`}
                      actions={
                        <Button
                          tone="primary"
                          onClick={() => {
                            setReport({
                              ...first,
                              purpose: "",
                              place: "",
                              project: undefined,
                              costs: [{ id: 9, kind: "train", amount: null }],
                              receipts: [],
                            });
                            setStep("trip");
                            setReached("trip");
                            setIsSent(false);
                          }}
                        >
                          新增報帳
                        </Button>
                      }
                    />
                  ) : step === "trip" ? (
                    <Trip {...part} />
                  ) : step === "costs" ? (
                    <Costs {...part} />
                  ) : step === "receipts" ? (
                    <Receipts {...part} />
                  ) : (
                    <Check report={report} onEdit={go} />
                  )}
                </ContentTransition>
                {!isSent && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "var(--group-gap)",
                    }}
                  >
                    {step !== "trip" && (
                      <Button
                        tone="ghost"
                        onClick={() =>
                          go(order[order.indexOf(step) - 1] ?? "trip")
                        }
                      >
                        上一步
                      </Button>
                    )}
                    <FormSubmit>
                      {step === "check" ? "送出報帳" : "繼續"}
                    </FormSubmit>
                  </div>
                )}
                {shown.length > 0 && <Problems problems={shown} />}
              </Card>
            </Form>
          </main>
        </ScrollArea>
      </Page>
    </div>
  );
}`,"what-became-of-it":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { StepTrack } from "./ui/step-track";
import { useUiLocale } from "./ui/ui-text";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "TWD", locale, short: true });
}

export function WhatBecameOfIt() {
  const money = useMoney();
  const sum = money(400 * 30);
  const [state, setState] = useState("returned");
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="狀態"
        widths="own"
        options={[
          { value: "draft", label: "草稿" },
          { value: "returned", label: "退回" },
          { value: "failed", label: "未送出" },
          { value: "paid", label: "已撥款" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <Card style={{ gap: "var(--space-8)", width: "100%" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            fontSize: "var(--text-title)",
            lineHeight: "var(--leading-title)",
          }}
        >
          <strong>台中春季商展</strong>
          <strong style={{ whiteSpace: "nowrap" }}>{sum}</strong>
        </div>
        {state === "draft" ? (
          <Notice title="已完成 4 個步驟中的 2 個">
            上次編輯為昨天 18:20。
          </Notice>
        ) : state === "returned" ? (
          <Notice tone="warning" title={\`\${"林志遠"}的提問\`}>
            飯店收據下方被裁掉了，可以麻煩重拍一張嗎？
          </Notice>
        ) : state === "failed" ? (
          <Notice tone="danger" title="報帳單未送出">
            目前處於離線狀態，所有內容已儲存在此裝置。
          </Notice>
        ) : (
          <Notice tone="success" title={\`已撥款 \${sum}\`}>
            已於 1月6日 入帳。
          </Notice>
        )}
        {(state === "returned" || state === "paid") && (
          <StepTrack
            label="狀態"
            steps={[
              { id: "sent", label: "已送出" },
              {
                id: "approved",
                label: state === "returned" ? "退回" : "已核准",
                failed: state === "returned",
              },
              { id: "paid", label: "已撥款" },
            ]}
            current={state === "returned" ? "approved" : "paid"}
          />
        )}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            tone="primary"
            onClick={() => setState(state === "paid" ? "draft" : "paid")}
          >
            {state === "draft"
              ? "繼續填寫"
              : state === "returned"
                ? "重新拍攝"
                : state === "failed"
                  ? "再試一次"
                  : "複製並新增"}
          </Button>
        </div>
      </Card>
    </div>
  );
}`}};export{e as default};