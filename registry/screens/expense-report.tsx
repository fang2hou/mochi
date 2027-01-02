"use client";

import {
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
import { Attachment } from "@/registry/mochi/ui/attachment";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { type DayRange } from "@/registry/mochi/ui/calendar-days";
import { Card } from "@/registry/mochi/ui/card";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { DatePicker } from "@/registry/mochi/ui/date-picker";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { FileDrop } from "@/registry/mochi/ui/file-drop";
import { Form, FormSubmit } from "@/registry/mochi/ui/form";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import { List, ListItem, ListRow, ListText } from "@/registry/mochi/ui/list";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { Notice } from "@/registry/mochi/ui/notice";
import { NumberField } from "@/registry/mochi/ui/number-field";
import { OrderSummary } from "@/registry/mochi/ui/order-summary";
import { Page } from "@/registry/mochi/ui/page";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Select } from "@/registry/mochi/ui/select";
import { StepTrack } from "@/registry/mochi/ui/step-track";
import { TextMorph } from "@/registry/mochi/ui/text-morph";
import { formatDateRange } from "@/registry/mochi/ui/time-format";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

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
    hotel: ["Hotel", BedDouble],
    train: ["Train", TrainFront],
    taxi: ["Taxi", CarTaxiFront],
    meal: ["Meal", UtensilsCrossed],
    other: ["Other", ReceiptText],
  };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "USD", locale, short: true });
}

const totalOf = (costs: readonly Cost[]) =>
  costs.reduce((sum, { amount }) => sum + (amount ?? 0), 0);

function useProblems({ purpose, place, project, costs, receipts }: Report) {
  const kinds = useKinds();
  const none: readonly Problem[] = [];
  return {
    trip: [
      purpose.trim() === "" && { field: "purpose", text: "Enter a purpose" },
      place.trim() === "" && { field: "place", text: "Enter a location" },
      project === undefined && { field: "project", text: "Choose a project" },
    ].filter((each) => each !== false),
    costs: costs
      .filter(({ amount }) => !amount)
      .map(({ id, kind }) => ({
        field: `amount-${id}`,
        text: `Enter an amount for ${kinds[kind][0]}`,
      })),
    receipts: costs
      .filter(
        ({ id, isLost }) =>
          !isLost && !receipts.some(({ cost }) => cost === id),
      )
      .map(({ id, kind }) => ({
        field: `lost-${id}`,
        text: `Add a receipt for ${kinds[kind][0]}`,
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
        gridTemplateColumns: `repeat(${isPhone ? 1 : 2}, minmax(0, 1fr))`,
        gap: "var(--space-2) var(--space-8)",
      }}
    >
      <Field invalid={purpose !== undefined}>
        <FieldLabel>Purpose</FieldLabel>
        <Input
          id="purpose"
          value={report.purpose}
          onChange={(event) => onChange({ purpose: event.target.value })}
        />
        <FieldMessage error={purpose} />
      </Field>
      <Field invalid={place !== undefined}>
        <FieldLabel>Location</FieldLabel>
        <Input
          id="place"
          value={report.place}
          onChange={(event) => onChange({ place: event.target.value })}
        />
        <FieldMessage error={place} />
      </Field>
      <Field>
        <FieldLabel>Dates</FieldLabel>
        <DatePicker
          label="Dates"
          mode="range"
          clearable={false}
          max="2026-12-18"
          value={report.dates}
          onValueChange={(dates) => onChange({ dates })}
        />
        <FieldMessage />
      </Field>
      <Field invalid={project !== undefined}>
        <FieldLabel>Project</FieldLabel>
        <div id="project">
          <Select<Project>
            label="Project"
            placeholder="Choose a project"
            options={[
              { value: "fair", label: "Trade shows" },
              { value: "sales", label: "Sales" },
              { value: "hiring", label: "Recruiting" },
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
                label="Expense type"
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
                invalid={problemOf(problems, `amount-${id}`) !== undefined}
              >
                <NumberField
                  id={`amount-${id}`}
                  label={`Amount for ${name}`}
                  min={0}
                  steppers={false}
                  format={{ style: "currency", currency: "USD" }}
                  value={amount}
                  onValueChange={(next) => put(id, { amount: next })}
                />
              </Field>
              <IconButton
                label={`Remove ${name}`}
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
          Add expense
        </Button>
        <span
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          <strong>Total</strong>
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
        aria-label="Expenses and receipts"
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
                      <Badge tone="success">Receipt added</Badge>
                    ) : cost.isLost ? (
                      <Badge>Receipt lost</Badge>
                    ) : (
                      <Button
                        id={`lost-${cost.id}`}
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
                        Lost receipt?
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
          aria-label={`Edit ${name}`}
          onClick={onEdit}
        >
          Edit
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
  const projects = {
    fair: "Trade shows",
    sales: "Sales",
    hiring: "Recruiting",
  };
  const lost = costs.filter(({ isLost }) => isLost);
  const time = (day: string) => new Date(`${day}T12:00`).getTime();
  const list = new Intl.ListFormat(locale, { type: "unit" });
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <Part name="Trip" onEdit={() => onEdit("trip")}>
        <DescriptionList
          items={[
            ["Purpose", purpose],
            ["Location", place],
            [
              "Dates",
              formatDateRange(time(dates.from), time(dates.to), locale),
            ],
            ["Project", project === undefined ? "" : projects[project]],
          ]}
        />
      </Part>
      <Part name="Expenses" onEdit={() => onEdit("costs")}>
        <OrderSummary
          items={[]}
          parts={costs.map(({ kind, amount }) => [
            kinds[kind][0],
            money(amount ?? 0),
          ])}
          total={money(totalOf(costs))}
        />
      </Part>
      <Part name="Receipts" onEdit={() => onEdit("receipts")}>
        <DescriptionList
          items={[
            ["Files", list.format(receipts.map(({ name }) => name))],
            ...(lost.length === 0
              ? []
              : [
                  [
                    "No receipt",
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
          ? "1 item needs attention"
          : `${String(problems.length)} items need attention`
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
              href={`#${field}`}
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
    purpose: "Spring trade show",
    place: "Chicago",
    dates: { from: "2026-12-14", to: "2026-12-16" },
    project: "fair",
    costs: [
      { id: 1, kind: "hotel", amount: 268 * 1 },
      { id: 2, kind: "train", amount: 94 * 1 },
      { id: 3, kind: "taxi", amount: null },
    ],
    receipts: [
      { id: 1, cost: 1, name: "hotel-chicago.pdf", bytes: 248_000, sent: 100 },
      { id: 2, cost: 2, name: "train-ticket.pdf", bytes: 91_000, sent: 100 },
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
                Travel expenses
              </h2>
              <span
                role="status"
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                <TextMorph text={saved === report ? "Saved" : "Saving"} />
              </span>
            </div>
            {!isSent && (
              <StepTrack
                label="Steps"
                steps={[
                  { id: "trip", label: "Trip" },
                  { id: "costs", label: "Expenses" },
                  { id: "receipts", label: "Receipts" },
                  { id: "check", label: "Review" },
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
                      title={`Sent to ${"Jonas Weber"}`}
                      description={`${money(totalOf(report.costs))} will arrive in your account by Jan 8.`}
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
                          New report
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
                        Back
                      </Button>
                    )}
                    <FormSubmit>
                      {step === "check" ? "Submit report" : "Continue"}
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
}
