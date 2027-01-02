"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import { Card, CardDescription, CardTitle } from "@/registry/mochi/ui/card";
import { Comparison } from "@/registry/mochi/ui/comparison";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/mochi/ui/dialog";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { OrderSummary } from "@/registry/mochi/ui/order-summary";
import { Page } from "@/registry/mochi/ui/page";
import { Price } from "@/registry/mochi/ui/price";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { Slider } from "@/registry/mochi/ui/slider";
import { TextMorph } from "@/registry/mochi/ui/text-morph";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

type PlanId = "solo" | "team" | "company";

type Period = "month" | "year";

interface Plan {
  readonly id: PlanId;
  readonly name: string;
  readonly audience: string;
  // For a month, in the smallest of the prices this page is written in.
  readonly amount: number;
  readonly limit: number;
  readonly functions: readonly string[];
}

function usePlans(): readonly Plan[] {
  return [
    {
      id: "solo",
      name: "Solo",
      audience: "For your own projects",
      amount: 6 * 1,
      limit: 1,
      functions: ["Unlimited projects", "3 guests", "7 days of history"],
    },
    {
      id: "team",
      name: "Team",
      audience: "For planning together",
      amount: 12 * 1,
      limit: 25,
      functions: [
        "Everything in Solo",
        "Shared calendar",
        "Unlimited guests",
        "1 year of history",
      ],
    },
    {
      id: "company",
      name: "Company",
      audience: "For multiple teams",
      amount: 18 * 1,
      limit: Number.POSITIVE_INFINITY,
      functions: [
        "Everything in Team",
        "Company sign-in",
        "Audit log",
        "Reply within 4 hours",
      ],
    },
  ];
}

const perMonth = (amount: number, period: Period) =>
  period === "year" ? (amount * 10) / 12 : amount;

const tick = {
  display: "flex",
  alignItems: "flex-start",
  gap: "var(--space-4)",
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

const quiet = {
  color: "var(--color-text-2)",
  fontSize: "var(--text-note)",
  lineHeight: "var(--leading-note)",
} as const;

interface PlanCardProps {
  readonly plan: Plan;
  readonly people: number;
  readonly period: Period;
  readonly isBest: boolean;
  readonly isChosen: boolean;
  readonly onChoose: () => void;
}

function PlanCard({
  plan,
  people,
  period,
  isBest,
  isChosen,
  onChoose,
}: PlanCardProps) {
  const locale = useUiLocale();
  const { name, audience, amount, limit, functions } = plan;
  const own = perMonth(amount, period);
  const isTooSmall = people > limit;
  const total = formatMoney(own * people, {
    currency: "USD",
    locale,
    short: true,
  });
  return (
    <Card
      tone={isBest ? "accent" : "surface"}
      outlined
      style={{
        display: "grid",
        gridRow: "span 6",
        gridTemplateRows: "subgrid",
        rowGap: "var(--space-4)",
      }}
    >
      <CardTitle trailing={isBest && <Badge leading={null}>Best fit</Badge>}>
        {name}
      </CardTitle>
      <CardDescription>{audience}</CardDescription>
      <Price
        size="large"
        style={{ marginTop: "var(--space-4)", alignContent: "start" }}
        amount={own}
        before={period === "year" ? amount : undefined}
        variants={[
          { amount },
          { amount: perMonth(amount, "year"), before: amount },
        ]}
        currency="USD"
        per={limit === 1 ? "a month" : "per person a month"}
      />
      <span style={quiet}>
        <TextMorph
          text={
            limit === 1
              ? "For 1 person"
              : isTooSmall
                ? "Up to 25 people"
                : `${total} a month for ${String(people)} people`
          }
        />
      </span>
      <Button
        tone={isBest && !isChosen ? "primary" : "secondary"}
        leading={isChosen && <Icon icon={Check} />}
        disabled={isTooSmall || isChosen}
        style={{ alignSelf: "start", marginBlock: "var(--space-4)" }}
        onClick={onChoose}
      >
        {isChosen ? "Your plan" : `Choose ${name}`}
      </Button>
      <ul
        style={{
          display: "grid",
          alignContent: "start",
          gap: "var(--space-3)",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {functions.map((each) => (
          <li key={each} style={tick}>
            <Icon
              icon={Check}
              style={{ marginTop: 3, color: "var(--color-accent-ink)" }}
            />
            {each}
          </li>
        ))}
      </ul>
    </Card>
  );
}

interface TrialDialogProps {
  readonly plan: Plan | undefined;
  readonly people: number;
  readonly period: Period;
  readonly onClose: () => void;
  readonly onStart: (plan: Plan) => void;
}

function TrialDialog({
  plan,
  people,
  period,
  onClose,
  onStart,
}: TrialDialogProps) {
  const locale = useUiLocale();
  const { state, run } = useFeedback();
  // What was asked last stays while the dialog closes.
  const [last, setLast] = useState(plan);
  if (plan !== undefined && plan !== last) setLast(plan);
  if (last === undefined) return null;
  const money = (amount: number) =>
    formatMoney(amount, { currency: "USD", locale, short: true });
  const isOne = last.limit === 1;
  const sum = last.amount * (isOne ? 1 : people) * (period === "year" ? 10 : 1);
  return (
    <Dialog
      open={plan !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent size="small">
        <DialogHeader>
          <DialogTitle>{`Start with ${last.name}`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <OrderSummary
            items={[
              {
                id: last.id,
                name: isOne
                  ? last.name
                  : `${last.name}, ${String(people)} people`,
                note: period === "year" ? "Billed yearly" : "Billed monthly",
                amount: money(sum),
              },
            ]}
            parts={[["14 days free", money(-sum)]]}
            total={money(0)}
            totalLabel="Due today"
            note={
              period === "year"
                ? `From Jan 1, ${money(sum)} a year`
                : `From Jan 1, ${money(sum)} a month`
            }
          />
        </DialogBody>
        <DialogFooter>
          <FeedbackButton
            tone="primary"
            feedback={state}
            onClick={() =>
              void run(async () => {
                await new Promise((resolve) => {
                  window.setTimeout(resolve, 1200);
                });
                onStart(last);
              })
            }
          >
            Start free trial
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AllFunctions({ best }: { readonly best: PlanId }) {
  return (
    <Comparison
      stickyHead
      label="All features"
      current={best}
      items={[
        { id: "solo", label: "Solo" },
        { id: "team", label: "Team" },
        { id: "company", label: "Company" },
      ]}
      rows={[
        {
          id: "projects",
          group: "Working together",
          label: "Projects",
          values: {
            solo: "Unlimited",
            team: "Unlimited",
            company: "Unlimited",
          },
        },
        {
          id: "guests",
          group: "Working together",
          label: "Guests",
          values: { solo: "3", team: "Unlimited", company: "Unlimited" },
        },
        {
          id: "history",
          group: "Working together",
          label: "History",
          values: { solo: "7 days", team: "1 year", company: "Unlimited" },
        },
        {
          id: "storage",
          group: "Working together",
          label: "Storage",
          values: { solo: "10 GB", team: "1 TB", company: "5 TB" },
        },
        {
          id: "calendar",
          group: "Working together",
          label: "Shared calendar",
          values: { solo: false, team: true, company: true },
        },
        {
          id: "two-step",
          group: "Security",
          label: "Two-step sign-in",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "sso",
          group: "Security",
          label: "Company sign-in",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "log",
          group: "Security",
          label: "Audit log",
          values: { solo: false, team: "30 days", company: "1 year" },
        },
        {
          id: "email",
          group: "Support",
          label: "Email",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "phone",
          group: "Support",
          label: "Phone",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "reply",
          group: "Support",
          label: "First reply",
          values: { solo: "2 days", team: "1 day", company: "4 hours" },
        },
      ]}
    />
  );
}

export function Plans() {
  const plans = usePlans();
  const isPhone = useNarrow(600);
  const [period, setPeriod] = useState<Period>("month");
  const [people, setPeople] = useState(8);
  const [asked, setAsked] = useState<PlanId>();
  const [chosen, setChosen] = useState<PlanId>();
  const best = plans.find(({ limit }) => people <= limit)?.id ?? "company";
  // One under the other, the one that fits comes first.
  const shown = isPhone
    ? plans.toSorted((a, b) => Number(b.id === best) - Number(a.id === best))
    : plans;
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr)",
              gap: "var(--space-12)",
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-16) 0 var(--space-16) var(--space-8)",
            }}
          >
            <h2
              style={{
                margin: 0,
                color: "var(--color-text-strong)",
                fontSize: "var(--text-figure)",
                lineHeight: "var(--leading-figure)",
                textAlign: "center",
              }}
            >
              Plans
            </h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "var(--space-8) var(--space-16)",
              }}
            >
              <Slider
                label="People on your team"
                showValue
                min={1}
                max={50}
                value={people}
                onValueChange={(next) => setPeople(next)}
                style={{
                  flex: "1 1 240px",
                  maxWidth: isPhone ? undefined : 400,
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--group-gap)",
                }}
              >
                <Badge
                  leading={null}
                  tone={period === "year" ? "success" : "neutral"}
                >
                  2 months free
                </Badge>
                <SegmentedControl
                  label="Billing period"
                  options={[
                    { value: "month", label: "Monthly" },
                    { value: "year", label: "Yearly" },
                  ]}
                  value={period}
                  onValueChange={setPeriod}
                />
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${isPhone ? 1 : 3}, minmax(0, 1fr))`,
                gap: "var(--space-8)",
              }}
            >
              {shown.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  people={people}
                  period={period}
                  isBest={plan.id === best}
                  isChosen={plan.id === chosen}
                  onChoose={() => setAsked(plan.id)}
                />
              ))}
            </div>
            <Card>
              <CardTitle>All features</CardTitle>
              <AllFunctions best={best} />
            </Card>
          </main>
        </ScrollArea>
      </Page>
      <TrialDialog
        plan={plans.find(({ id }) => id === asked)}
        people={people}
        period={period}
        onClose={() => setAsked(undefined)}
        onStart={({ id }) => {
          setChosen(id);
          setAsked(undefined);
        }}
      />
    </div>
  );
}
