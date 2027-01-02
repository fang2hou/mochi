var e={texts:{examplePlans:`Offres et fonctionnalités`,exampleGrowing:`Quand l’équipe grandit`,title:`Offres`,period:`Facturation`,monthly:`Mensuel`,yearly:`Annuel`,twoFree:`2 mois offerts`,people:`Taille de l’équipe`,solo:`Solo`,team:`Équipe`,company:`Entreprise`,soloFor:`Pour vos projets personnels`,teamFor:`Pour planifier à plusieurs`,companyFor:`Pour plusieurs équipes`,bestFit:`Conseillé`,perMonth:`par mois`,perPerson:`par personne par mois`,forPeople:(e,t)=>`${e} par mois pour ${t} personnes`,forOne:`Pour une personne`,upTo25:`Jusqu’à 25 personnes`,choose:e=>`Choisir ${e}`,yourPlan:`Votre offre`,soloA:`Projets illimités`,soloB:`3 invités`,soloC:`7 jours d’historique`,teamA:`Tout Solo inclus`,teamB:`Calendrier partagé`,teamC:`Invités illimités`,teamD:`1 an d’historique`,companyA:`Tout Équipe inclus`,companyB:`Connexion d’entreprise`,companyC:`Journal d’audit`,companyD:`Réponse sous 4 heures`,allFunctions:`Toutes les fonctionnalités`,work:`Travail d’équipe`,security:`Sécurité`,help:`Assistance`,projects:`Projets`,guests:`Invités`,history:`Historique`,storage:`Stockage`,calendar:`Calendrier partagé`,twoStep:`Validation en deux étapes`,sso:`Connexion d’entreprise`,log:`Journal d’audit`,email:`E-mail`,phone:`Téléphone`,reply:`Première réponse`,unlimited:`Illimité`,days7:`7 jours`,days30:`30 jours`,year1:`1 an`,workdays2:`2 jours`,workday1:`1 jour`,hours4:`4 heures`,startTitle:e=>`Démarrer avec ${e}`,itemFor:(e,t)=>`${e}, ${t} personnes`,paidMonthly:`Facturé chaque mois`,paidYearly:`Facturé chaque année`,trial:`14 jours d’essai gratuit`,dueToday:`À payer aujourd’hui`,thenMonth:e=>`À partir du 1er janvier, ${e} par mois`,thenYear:e=>`À partir du 1er janvier, ${e} par an`,startTrial:`Démarrer l’essai`,planOf:e=>`Offre ${e}`,peopleNow:e=>`${e} personnes`,newPeople:`Personnes à partir d’aujourd’hui`,more:e=>`${e} personnes en plus`,oneMore:`1 personne en plus`,fewer:e=>`${e} personnes en moins`,oneFewer:`1 personne en moins`,same:`Aucun changement`,rest:`Du 18 au 31 décembre`,untilEnd:`Accès jusqu’au 31 décembre`,nextMonth:e=>`À partir du 1er janvier, ${e} par mois`,addPeople:`Ajouter des personnes`,removePeople:`Retirer des personnes`,currency:`EUR`,rate:1},code:{plans:`import { Check } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardDescription, CardTitle } from "./ui/card";
import { Comparison } from "./ui/comparison";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { formatMoney } from "./ui/money-format";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { Price } from "./ui/price";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Slider } from "./ui/slider";
import { TextMorph } from "./ui/text-morph";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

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
      audience: "Pour vos projets personnels",
      amount: 6 * 1,
      limit: 1,
      functions: ["Projets illimités", "3 invités", "7 jours d’historique"],
    },
    {
      id: "team",
      name: "Équipe",
      audience: "Pour planifier à plusieurs",
      amount: 12 * 1,
      limit: 25,
      functions: [
        "Tout Solo inclus",
        "Calendrier partagé",
        "Invités illimités",
        "1 an d’historique",
      ],
    },
    {
      id: "company",
      name: "Entreprise",
      audience: "Pour plusieurs équipes",
      amount: 18 * 1,
      limit: Number.POSITIVE_INFINITY,
      functions: [
        "Tout Équipe inclus",
        "Connexion d’entreprise",
        "Journal d’audit",
        "Réponse sous 4 heures",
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
    currency: "EUR",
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
      <CardTitle trailing={isBest && <Badge leading={null}>Conseillé</Badge>}>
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
        currency="EUR"
        per={limit === 1 ? "par mois" : "par personne par mois"}
      />
      <span style={quiet}>
        <TextMorph
          text={
            limit === 1
              ? "Pour une personne"
              : isTooSmall
                ? "Jusqu’à 25 personnes"
                : \`\${total} par mois pour \${String(people)} personnes\`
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
        {isChosen ? "Votre offre" : \`Choisir \${name}\`}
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
    formatMoney(amount, { currency: "EUR", locale, short: true });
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
          <DialogTitle>{\`D\\xE9marrer avec \${last.name}\`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <OrderSummary
            items={[
              {
                id: last.id,
                name: isOne
                  ? last.name
                  : \`\${last.name}, \${String(people)} personnes\`,
                note:
                  period === "year"
                    ? "Facturé chaque année"
                    : "Facturé chaque mois",
                amount: money(sum),
              },
            ]}
            parts={[["14 jours d’essai gratuit", money(-sum)]]}
            total={money(0)}
            totalLabel="À payer aujourd’hui"
            note={
              period === "year"
                ? \`\\xC0 partir du 1er janvier, \${money(sum)} par an\`
                : \`\\xC0 partir du 1er janvier, \${money(sum)} par mois\`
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
            Démarrer l’essai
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
      label="Toutes les fonctionnalités"
      current={best}
      items={[
        { id: "solo", label: "Solo" },
        { id: "team", label: "Équipe" },
        { id: "company", label: "Entreprise" },
      ]}
      rows={[
        {
          id: "projects",
          group: "Travail d’équipe",
          label: "Projets",
          values: {
            solo: "Illimité",
            team: "Illimité",
            company: "Illimité",
          },
        },
        {
          id: "guests",
          group: "Travail d’équipe",
          label: "Invités",
          values: { solo: "3", team: "Illimité", company: "Illimité" },
        },
        {
          id: "history",
          group: "Travail d’équipe",
          label: "Historique",
          values: { solo: "7 jours", team: "1 an", company: "Illimité" },
        },
        {
          id: "storage",
          group: "Travail d’équipe",
          label: "Stockage",
          values: { solo: "10 GB", team: "1 TB", company: "5 TB" },
        },
        {
          id: "calendar",
          group: "Travail d’équipe",
          label: "Calendrier partagé",
          values: { solo: false, team: true, company: true },
        },
        {
          id: "two-step",
          group: "Sécurité",
          label: "Validation en deux étapes",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "sso",
          group: "Sécurité",
          label: "Connexion d’entreprise",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "log",
          group: "Sécurité",
          label: "Journal d’audit",
          values: { solo: false, team: "30 jours", company: "1 an" },
        },
        {
          id: "email",
          group: "Assistance",
          label: "E-mail",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "phone",
          group: "Assistance",
          label: "Téléphone",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "reply",
          group: "Assistance",
          label: "Première réponse",
          values: { solo: "2 jours", team: "1 jour", company: "4 heures" },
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
              Offres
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
                label="Taille de l’équipe"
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
                  2 mois offerts
                </Badge>
                <SegmentedControl
                  label="Facturation"
                  options={[
                    { value: "month", label: "Mensuel" },
                    { value: "year", label: "Annuel" },
                  ]}
                  value={period}
                  onValueChange={setPeriod}
                />
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: \`repeat(\${isPhone ? 1 : 3}, minmax(0, 1fr))\`,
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
              <CardTitle>Toutes les fonctionnalités</CardTitle>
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
}`,"team-grows":`import { useState } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel } from "./ui/field";
import { formatMoney } from "./ui/money-format";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { useUiLocale } from "./ui/ui-text";

export function TeamGrows() {
  const locale = useUiLocale();
  const { state, run } = useFeedback();
  const [paid, setPaid] = useState(8);
  const [people, setPeople] = useState(12);
  const added = people - paid;
  const each = 12 * 1;
  const money = (amount: number) =>
    formatMoney(amount, { currency: "EUR", locale, short: true });
  // Fourteen of the 31 days are left.
  const due = Math.max(added, 0) * each * (14 / 31);
  const count = String(Math.abs(added));
  const change =
    added === 0
      ? "Aucun changement"
      : added > 0
        ? added === 1
          ? "1 personne en plus"
          : \`\${count} personnes en plus\`
        : added === -1
          ? "1 personne en moins"
          : \`\${count} personnes en moins\`;
  return (
    <Card size="large" style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{\`Offre \${"Équipe"}\`}</CardTitle>
        <CardDescription>{\`\${String(paid)} personnes\`}</CardDescription>
      </CardHeader>
      <Field>
        <FieldLabel>Personnes à partir d’aujourd’hui</FieldLabel>
        <NumberField
          min={2}
          max={25}
          value={people}
          onValueChange={(next) => setPeople(next ?? paid)}
        />
      </Field>
      <OrderSummary
        items={[
          {
            id: "people",
            name: change,
            note:
              added < 0 ? "Accès jusqu’au 31 décembre" : "Du 18 au 31 décembre",
            amount: money(due),
          },
        ]}
        total={money(due)}
        totalLabel="À payer aujourd’hui"
        note={\`\\xC0 partir du 1er janvier, \${money(people * each)} par mois\`}
      />
      <CardFooter>
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={added === 0}
          onClick={() =>
            void run(async () => {
              await new Promise((resolve) => {
                window.setTimeout(resolve, 1200);
              });
              setPaid(people);
            })
          }
        >
          {added < 0 ? "Retirer des personnes" : "Ajouter des personnes"}
        </FeedbackButton>
      </CardFooter>
    </Card>
  );
}`}};export{e as default};