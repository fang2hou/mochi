var e={texts:{exampleReport:`4단계 출장비 정산`,exampleStates:`임시저장, 반려, 전송 실패, 지급 완료`,title:`출장비 정산`,saved:`저장됨`,saving:`저장 중`,steps:`단계`,trip:`출장`,costs:`내역`,receipts:`영수증`,check:`검토`,purpose:`목적`,purposeValue:`춘계 박람회`,place:`출장지`,placeValue:`부산`,dates:`기간`,project:`프로젝트`,projectHint:`프로젝트 선택`,fair:`박람회`,sales:`영업`,hiring:`채용`,hotel:`숙박`,train:`기차`,taxi:`택시`,meal:`식비`,other:`기타`,kind:`비용 항목`,amountOf:e=>`${e} 금액`,remove:e=>`${e} 삭제`,addCost:`내역 추가`,total:`합계`,allCosts:`비용 및 영수증`,attached:`첨부됨`,lost:`분실`,noReceipt:`영수증 분실`,hotelFile:`hotel-busan.pdf`,trainFile:`ktx-ticket.pdf`,back:`이전`,next:`다음`,fixTitle:e=>`누락된 항목 ${e}개`,fixOne:`누락된 항목 1개`,needPurpose:`출장 목적을 입력해 주세요`,needPlace:`출장지를 입력해 주세요`,needAmount:e=>`${e} 금액을 입력해 주세요`,needReceipt:e=>`${e} 영수증을 첨부해 주세요`,change:`수정`,changePart:e=>`${e} 수정`,files:`첨부 파일`,without:`영수증 없음`,send:`정산 신청`,sentTitle:e=>`${e} 님에게 제출됨`,manager:`김도윤`,sentText:e=>`1월 8일까지 계좌로 ${e}이 입금됩니다.`,newReport:`새 정산서`,report:`부산 춘계 박람회`,state:`상태`,stateDraft:`임시저장`,stateReturned:`반려`,stateFailed:`미전송`,statePaid:`지급됨`,sent:`제출`,approved:`승인`,paid:`지급`,draftTitle:`4단계 중 2단계 완료`,draftText:`어제 오후 6:20에 마지막으로 수정했습니다.`,returnedTitle:e=>`${e} 님의 확인 요청`,returnedText:`호텔 영수증 아랫부분이 잘렸어요. 다시 찍어 주실 수 있을까요?`,failedTitle:`정산서가 전송되지 않았습니다`,failedText:`오프라인 상태입니다. 작성한 내용은 모두 이 기기에 저장되어 있습니다.`,paidTitle:e=>`${e} 지급 완료`,paidText:`1월 6일에 계좌로 입금되었습니다.`,goOn:`이어서 작성`,newPhoto:`다시 촬영`,tryAgain:`다시 시도`,similar:`복사하여 작성`,currency:`KRW`,rate:1e3},code:{"expense-report":`import {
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
    hotel: ["숙박", BedDouble],
    train: ["기차", TrainFront],
    taxi: ["택시", CarTaxiFront],
    meal: ["식비", UtensilsCrossed],
    other: ["기타", ReceiptText],
  };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "KRW", locale, short: true });
}

const totalOf = (costs: readonly Cost[]) =>
  costs.reduce((sum, { amount }) => sum + (amount ?? 0), 0);

function useProblems({ purpose, place, project, costs, receipts }: Report) {
  const kinds = useKinds();
  const none: readonly Problem[] = [];
  return {
    trip: [
      purpose.trim() === "" && {
        field: "purpose",
        text: "출장 목적을 입력해 주세요",
      },
      place.trim() === "" && { field: "place", text: "출장지를 입력해 주세요" },
      project === undefined && { field: "project", text: "프로젝트 선택" },
    ].filter((each) => each !== false),
    costs: costs
      .filter(({ amount }) => !amount)
      .map(({ id, kind }) => ({
        field: \`amount-\${id}\`,
        text: \`\${kinds[kind][0]} 금액을 입력해 주세요\`,
      })),
    receipts: costs
      .filter(
        ({ id, isLost }) =>
          !isLost && !receipts.some(({ cost }) => cost === id),
      )
      .map(({ id, kind }) => ({
        field: \`lost-\${id}\`,
        text: \`\${kinds[kind][0]} 영수증을 첨부해 주세요\`,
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
        <FieldLabel>목적</FieldLabel>
        <Input
          id="purpose"
          value={report.purpose}
          onChange={(event) => onChange({ purpose: event.target.value })}
        />
        <FieldMessage error={purpose} />
      </Field>
      <Field invalid={place !== undefined}>
        <FieldLabel>출장지</FieldLabel>
        <Input
          id="place"
          value={report.place}
          onChange={(event) => onChange({ place: event.target.value })}
        />
        <FieldMessage error={place} />
      </Field>
      <Field>
        <FieldLabel>기간</FieldLabel>
        <DatePicker
          label="기간"
          mode="range"
          clearable={false}
          max="2026-12-18"
          value={report.dates}
          onValueChange={(dates) => onChange({ dates })}
        />
        <FieldMessage />
      </Field>
      <Field invalid={project !== undefined}>
        <FieldLabel>프로젝트</FieldLabel>
        <div id="project">
          <Select<Project>
            label="프로젝트"
            placeholder="프로젝트 선택"
            options={[
              { value: "fair", label: "박람회" },
              { value: "sales", label: "영업" },
              { value: "hiring", label: "채용" },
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
                label="비용 항목"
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
                  label={\`\${name} 금액\`}
                  min={0}
                  steppers={false}
                  format={{ style: "currency", currency: "KRW" }}
                  value={amount}
                  onValueChange={(next) => put(id, { amount: next })}
                />
              </Field>
              <IconButton
                label={\`\${name} 삭제\`}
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
          내역 추가
        </Button>
        <span
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          <strong>합계</strong>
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
        aria-label="비용 및 영수증"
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
                      <Badge tone="success">첨부됨</Badge>
                    ) : cost.isLost ? (
                      <Badge>분실</Badge>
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
                        영수증 분실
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
          aria-label={\`\${name} 수정\`}
          onClick={onEdit}
        >
          수정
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
  const projects = { fair: "박람회", sales: "영업", hiring: "채용" };
  const lost = costs.filter(({ isLost }) => isLost);
  const time = (day: string) => new Date(\`\${day}T12:00\`).getTime();
  const list = new Intl.ListFormat(locale, { type: "unit" });
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <Part name="출장" onEdit={() => onEdit("trip")}>
        <DescriptionList
          items={[
            ["목적", purpose],
            ["출장지", place],
            ["기간", formatDateRange(time(dates.from), time(dates.to), locale)],
            ["프로젝트", project === undefined ? "" : projects[project]],
          ]}
        />
      </Part>
      <Part name="내역" onEdit={() => onEdit("costs")}>
        <OrderSummary
          items={[]}
          parts={costs.map(({ kind, amount }) => [
            kinds[kind][0],
            money(amount ?? 0),
          ])}
          total={money(totalOf(costs))}
        />
      </Part>
      <Part name="영수증" onEdit={() => onEdit("receipts")}>
        <DescriptionList
          items={[
            ["첨부 파일", list.format(receipts.map(({ name }) => name))],
            ...(lost.length === 0
              ? []
              : [
                  [
                    "영수증 없음",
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
          ? "누락된 항목 1개"
          : \`누락된 항목 \${String(problems.length)}개\`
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
    purpose: "춘계 박람회",
    place: "부산",
    dates: { from: "2026-12-14", to: "2026-12-16" },
    project: "fair",
    costs: [
      { id: 1, kind: "hotel", amount: 268 * 1000 },
      { id: 2, kind: "train", amount: 94 * 1000 },
      { id: 3, kind: "taxi", amount: null },
    ],
    receipts: [
      { id: 1, cost: 1, name: "hotel-busan.pdf", bytes: 248_000, sent: 100 },
      { id: 2, cost: 2, name: "ktx-ticket.pdf", bytes: 91_000, sent: 100 },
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
                출장비 정산
              </h2>
              <span
                role="status"
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                <TextMorph text={saved === report ? "저장됨" : "저장 중"} />
              </span>
            </div>
            {!isSent && (
              <StepTrack
                label="단계"
                steps={[
                  { id: "trip", label: "출장" },
                  { id: "costs", label: "내역" },
                  { id: "receipts", label: "영수증" },
                  { id: "check", label: "검토" },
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
                      title={\`\${"김도윤"} 님에게 제출됨\`}
                      description={\`1월 8일까지 계좌로 \${money(totalOf(report.costs))}이 입금됩니다.\`}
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
                          새 정산서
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
                        이전
                      </Button>
                    )}
                    <FormSubmit>
                      {step === "check" ? "정산 신청" : "다음"}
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
    formatMoney(amount, { currency: "KRW", locale, short: true });
}

export function WhatBecameOfIt() {
  const money = useMoney();
  const sum = money(400 * 1000);
  const [state, setState] = useState("returned");
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="상태"
        widths="own"
        options={[
          { value: "draft", label: "임시저장" },
          { value: "returned", label: "반려" },
          { value: "failed", label: "미전송" },
          { value: "paid", label: "지급됨" },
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
          <strong>부산 춘계 박람회</strong>
          <strong style={{ whiteSpace: "nowrap" }}>{sum}</strong>
        </div>
        {state === "draft" ? (
          <Notice title="4단계 중 2단계 완료">
            어제 오후 6:20에 마지막으로 수정했습니다.
          </Notice>
        ) : state === "returned" ? (
          <Notice tone="warning" title={\`\${"김도윤"} 님의 확인 요청\`}>
            호텔 영수증 아랫부분이 잘렸어요. 다시 찍어 주실 수 있을까요?
          </Notice>
        ) : state === "failed" ? (
          <Notice tone="danger" title="정산서가 전송되지 않았습니다">
            오프라인 상태입니다. 작성한 내용은 모두 이 기기에 저장되어 있습니다.
          </Notice>
        ) : (
          <Notice tone="success" title={\`\${sum} 지급 완료\`}>
            1월 6일에 계좌로 입금되었습니다.
          </Notice>
        )}
        {(state === "returned" || state === "paid") && (
          <StepTrack
            label="상태"
            steps={[
              { id: "sent", label: "제출" },
              {
                id: "approved",
                label: state === "returned" ? "반려" : "승인",
                failed: state === "returned",
              },
              { id: "paid", label: "지급" },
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
              ? "이어서 작성"
              : state === "returned"
                ? "다시 촬영"
                : state === "failed"
                  ? "다시 시도"
                  : "복사하여 작성"}
          </Button>
        </div>
      </Card>
    </div>
  );
}`}};export{e as default};