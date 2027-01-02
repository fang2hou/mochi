var e={texts:{exampleReport:`Note de frais en quatre étapes`,exampleStates:`Brouillon, renvoyée, non envoyée, remboursée`,title:`Frais de déplacement`,saved:`Enregistré`,saving:`Enregistrement`,steps:`Étapes`,trip:`Mission`,costs:`Frais`,receipts:`Justificatifs`,check:`Vérification`,purpose:`Motif`,purposeValue:`Salon de printemps`,place:`Lieu`,placeValue:`Lyon`,dates:`Dates`,project:`Projet`,projectHint:`Choisir un projet`,fair:`Salons professionnels`,sales:`Ventes`,hiring:`Recrutement`,hotel:`Hôtel`,train:`Train`,taxi:`Taxi`,meal:`Repas`,other:`Autre`,kind:`Catégorie de frais`,amountOf:e=>`Montant pour ${e}`,remove:e=>`Supprimer ${e}`,addCost:`Ajouter un frais`,total:`Total`,allCosts:`Frais et justificatifs`,attached:`Justificatif joint`,lost:`Perdu`,noReceipt:`Reçu perdu ?`,hotelFile:`hotel-lyon.pdf`,trainFile:`billet-train.pdf`,back:`Retour`,next:`Continuer`,fixTitle:e=>`${e} éléments manquants`,fixOne:`1 élément manquant`,needPurpose:`Indiquez le motif`,needPlace:`Indiquez le lieu`,needAmount:e=>`Indiquez le montant pour ${e}`,needReceipt:e=>`Ajoutez un justificatif pour ${e}`,change:`Modifier`,changePart:e=>`Modifier ${e}`,files:`Fichiers`,without:`Sans justificatif`,send:`Envoyer la note`,sentTitle:e=>`Envoyée à ${e}`,manager:`Thomas Laurent`,sentText:e=>`${e} seront virés sur votre compte d’ici le 8 janvier.`,newReport:`Nouvelle note`,report:`Salon de printemps à Lyon`,state:`État`,stateDraft:`Brouillon`,stateReturned:`Renvoyée`,stateFailed:`Échec`,statePaid:`Payée`,sent:`Envoyée`,approved:`Validée`,paid:`Remboursée`,draftTitle:`Deux étapes sur quatre terminées`,draftText:`Dernière modification hier à 18 h 20.`,returnedTitle:e=>`Question de ${e}`,returnedText:`Le bas de la facture d’hôtel est coupé. Peux-tu la reprendre en photo ?`,failedTitle:`La note n’a pas été envoyée`,failedText:`Vous êtes hors ligne. Tout est enregistré sur cet appareil.`,paidTitle:e=>`${e} remboursés`,paidText:`Virés sur votre compte le 6 janvier.`,goOn:`Continuer`,newPhoto:`Nouvelle photo`,tryAgain:`Réessayer`,similar:`Dupliquer`,currency:`EUR`,rate:1},code:{"expense-report":`import {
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
    hotel: ["Hôtel", BedDouble],
    train: ["Train", TrainFront],
    taxi: ["Taxi", CarTaxiFront],
    meal: ["Repas", UtensilsCrossed],
    other: ["Autre", ReceiptText],
  };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "EUR", locale, short: true });
}

const totalOf = (costs: readonly Cost[]) =>
  costs.reduce((sum, { amount }) => sum + (amount ?? 0), 0);

function useProblems({ purpose, place, project, costs, receipts }: Report) {
  const kinds = useKinds();
  const none: readonly Problem[] = [];
  return {
    trip: [
      purpose.trim() === "" && { field: "purpose", text: "Indiquez le motif" },
      place.trim() === "" && { field: "place", text: "Indiquez le lieu" },
      project === undefined && { field: "project", text: "Choisir un projet" },
    ].filter((each) => each !== false),
    costs: costs
      .filter(({ amount }) => !amount)
      .map(({ id, kind }) => ({
        field: \`amount-\${id}\`,
        text: \`Indiquez le montant pour \${kinds[kind][0]}\`,
      })),
    receipts: costs
      .filter(
        ({ id, isLost }) =>
          !isLost && !receipts.some(({ cost }) => cost === id),
      )
      .map(({ id, kind }) => ({
        field: \`lost-\${id}\`,
        text: \`Ajoutez un justificatif pour \${kinds[kind][0]}\`,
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
        <FieldLabel>Motif</FieldLabel>
        <Input
          id="purpose"
          value={report.purpose}
          onChange={(event) => onChange({ purpose: event.target.value })}
        />
        <FieldMessage error={purpose} />
      </Field>
      <Field invalid={place !== undefined}>
        <FieldLabel>Lieu</FieldLabel>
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
        <FieldLabel>Projet</FieldLabel>
        <div id="project">
          <Select<Project>
            label="Projet"
            placeholder="Choisir un projet"
            options={[
              { value: "fair", label: "Salons professionnels" },
              { value: "sales", label: "Ventes" },
              { value: "hiring", label: "Recrutement" },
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
                label="Catégorie de frais"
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
                  label={\`Montant pour \${name}\`}
                  min={0}
                  steppers={false}
                  format={{ style: "currency", currency: "EUR" }}
                  value={amount}
                  onValueChange={(next) => put(id, { amount: next })}
                />
              </Field>
              <IconButton
                label={\`Supprimer \${name}\`}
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
          Ajouter un frais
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
        aria-label="Frais et justificatifs"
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
                      <Badge tone="success">Justificatif joint</Badge>
                    ) : cost.isLost ? (
                      <Badge>Perdu</Badge>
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
                        Reçu perdu ?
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
          aria-label={\`Modifier \${name}\`}
          onClick={onEdit}
        >
          Modifier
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
    fair: "Salons professionnels",
    sales: "Ventes",
    hiring: "Recrutement",
  };
  const lost = costs.filter(({ isLost }) => isLost);
  const time = (day: string) => new Date(\`\${day}T12:00\`).getTime();
  const list = new Intl.ListFormat(locale, { type: "unit" });
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <Part name="Mission" onEdit={() => onEdit("trip")}>
        <DescriptionList
          items={[
            ["Motif", purpose],
            ["Lieu", place],
            [
              "Dates",
              formatDateRange(time(dates.from), time(dates.to), locale),
            ],
            ["Projet", project === undefined ? "" : projects[project]],
          ]}
        />
      </Part>
      <Part name="Frais" onEdit={() => onEdit("costs")}>
        <OrderSummary
          items={[]}
          parts={costs.map(({ kind, amount }) => [
            kinds[kind][0],
            money(amount ?? 0),
          ])}
          total={money(totalOf(costs))}
        />
      </Part>
      <Part name="Justificatifs" onEdit={() => onEdit("receipts")}>
        <DescriptionList
          items={[
            ["Fichiers", list.format(receipts.map(({ name }) => name))],
            ...(lost.length === 0
              ? []
              : [
                  [
                    "Sans justificatif",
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
          ? "1 élément manquant"
          : \`\${String(problems.length)} \\xE9l\\xE9ments manquants\`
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
    purpose: "Salon de printemps",
    place: "Lyon",
    dates: { from: "2026-12-14", to: "2026-12-16" },
    project: "fair",
    costs: [
      { id: 1, kind: "hotel", amount: 268 * 1 },
      { id: 2, kind: "train", amount: 94 * 1 },
      { id: 3, kind: "taxi", amount: null },
    ],
    receipts: [
      { id: 1, cost: 1, name: "hotel-lyon.pdf", bytes: 248_000, sent: 100 },
      { id: 2, cost: 2, name: "billet-train.pdf", bytes: 91_000, sent: 100 },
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
                Frais de déplacement
              </h2>
              <span
                role="status"
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                <TextMorph
                  text={saved === report ? "Enregistré" : "Enregistrement"}
                />
              </span>
            </div>
            {!isSent && (
              <StepTrack
                label="Étapes"
                steps={[
                  { id: "trip", label: "Mission" },
                  { id: "costs", label: "Frais" },
                  { id: "receipts", label: "Justificatifs" },
                  { id: "check", label: "Vérification" },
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
                      title={\`Envoy\\xE9e \\xE0 \${"Thomas Laurent"}\`}
                      description={\`\${money(totalOf(report.costs))} seront vir\\xE9s sur votre compte d’ici le 8 janvier.\`}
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
                          Nouvelle note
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
                        Retour
                      </Button>
                    )}
                    <FormSubmit>
                      {step === "check" ? "Envoyer la note" : "Continuer"}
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
    formatMoney(amount, { currency: "EUR", locale, short: true });
}

export function WhatBecameOfIt() {
  const money = useMoney();
  const sum = money(400 * 1);
  const [state, setState] = useState("returned");
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="État"
        widths="own"
        options={[
          { value: "draft", label: "Brouillon" },
          { value: "returned", label: "Renvoyée" },
          { value: "failed", label: "Échec" },
          { value: "paid", label: "Payée" },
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
          <strong>Salon de printemps à Lyon</strong>
          <strong style={{ whiteSpace: "nowrap" }}>{sum}</strong>
        </div>
        {state === "draft" ? (
          <Notice title="Deux étapes sur quatre terminées">
            Dernière modification hier à 18 h 20.
          </Notice>
        ) : state === "returned" ? (
          <Notice tone="warning" title={\`Question de \${"Thomas Laurent"}\`}>
            Le bas de la facture d’hôtel est coupé. Peux-tu la reprendre en
            photo ?
          </Notice>
        ) : state === "failed" ? (
          <Notice tone="danger" title="La note n’a pas été envoyée">
            Vous êtes hors ligne. Tout est enregistré sur cet appareil.
          </Notice>
        ) : (
          <Notice tone="success" title={\`\${sum} rembours\\xE9s\`}>
            Virés sur votre compte le 6 janvier.
          </Notice>
        )}
        {(state === "returned" || state === "paid") && (
          <StepTrack
            label="État"
            steps={[
              { id: "sent", label: "Envoyée" },
              {
                id: "approved",
                label: state === "returned" ? "Renvoyée" : "Validée",
                failed: state === "returned",
              },
              { id: "paid", label: "Remboursée" },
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
              ? "Continuer"
              : state === "returned"
                ? "Nouvelle photo"
                : state === "failed"
                  ? "Réessayer"
                  : "Dupliquer"}
          </Button>
        </div>
      </Card>
    </div>
  );
}`}};export{e as default};