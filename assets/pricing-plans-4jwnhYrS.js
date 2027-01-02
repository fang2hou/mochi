var e={texts:{examplePlans:`요금제와 전체 기능`,exampleGrowing:`팀 인원이 바뀔 때`,title:`요금제`,period:`결제 주기`,monthly:`월간`,yearly:`연간`,twoFree:`2개월 무료`,people:`팀 인원`,solo:`개인`,team:`팀`,company:`기업`,soloFor:`개인 프로젝트용`,teamFor:`함께 계획하는 팀용`,companyFor:`여러 팀이 함께 쓰는 조직용`,bestFit:`가장 적합`,perMonth:`매월`,perPerson:`1인당 매월`,forPeople:(e,t)=>`${t}명 기준 월 ${e}`,forOne:`1인 전용`,upTo25:`최대 25명`,choose:e=>`${e} 선택`,yourPlan:`현재 요금제`,soloA:`무제한 프로젝트`,soloB:`게스트 3명`,soloC:`7일 기록 보관`,teamA:`개인 요금제의 모든 기능`,teamB:`공유 캘린더`,teamC:`무제한 게스트`,teamD:`1년 기록 보관`,companyA:`팀 요금제의 모든 기능`,companyB:`기업 계정 로그인`,companyC:`감사 로그`,companyD:`4시간 이내 첫 답변`,allFunctions:`전체 기능`,work:`협업`,security:`보안`,help:`고객 지원`,projects:`프로젝트`,guests:`게스트`,history:`이력`,storage:`저장 용량`,calendar:`공유 캘린더`,twoStep:`2단계 인증`,sso:`기업 계정 로그인`,log:`감사 로그`,email:`이메일`,phone:`전화`,reply:`첫 답변`,unlimited:`무제한`,days7:`7일`,days30:`30일`,year1:`1년`,workdays2:`2일`,workday1:`1일`,hours4:`4시간`,startTitle:e=>`${e} 요금제로 시작`,itemFor:(e,t)=>`${e}, ${t}명`,paidMonthly:`월간 결제`,paidYearly:`연간 결제`,trial:`14일 무료 체험`,dueToday:`오늘 결제 금액`,thenMonth:e=>`1월 1일부터 월 ${e}`,thenYear:e=>`1월 1일부터 연 ${e}`,startTrial:`무료 체험 시작`,planOf:e=>`${e} 요금제`,peopleNow:e=>`${e}명`,newPeople:`오늘부터 적용할 인원`,more:e=>`${e}명 추가`,oneMore:`1명 추가`,fewer:e=>`${e}명 감소`,oneFewer:`1명 감소`,same:`변경 없음`,rest:`12월 18일부터 31일까지`,untilEnd:`12월 31일까지 이용 가능`,nextMonth:e=>`1월 1일부터 월 ${e}`,addPeople:`인원 추가`,removePeople:`인원 줄이기`,currency:`KRW`,rate:500},code:{plans:`import { Check } from "lucide-react";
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
      name: "개인",
      audience: "개인 프로젝트용",
      amount: 6 * 500,
      limit: 1,
      functions: ["무제한 프로젝트", "게스트 3명", "7일 기록 보관"],
    },
    {
      id: "team",
      name: "팀",
      audience: "함께 계획하는 팀용",
      amount: 12 * 500,
      limit: 25,
      functions: [
        "개인 요금제의 모든 기능",
        "공유 캘린더",
        "무제한 게스트",
        "1년 기록 보관",
      ],
    },
    {
      id: "company",
      name: "기업",
      audience: "여러 팀이 함께 쓰는 조직용",
      amount: 18 * 500,
      limit: Number.POSITIVE_INFINITY,
      functions: [
        "팀 요금제의 모든 기능",
        "기업 계정 로그인",
        "감사 로그",
        "4시간 이내 첫 답변",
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
    currency: "KRW",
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
      <CardTitle trailing={isBest && <Badge leading={null}>가장 적합</Badge>}>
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
        currency="KRW"
        per={limit === 1 ? "매월" : "1인당 매월"}
      />
      <span style={quiet}>
        <TextMorph
          text={
            limit === 1
              ? "1인 전용"
              : isTooSmall
                ? "최대 25명"
                : \`\${String(people)}명 기준 월 \${total}\`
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
        {isChosen ? "현재 요금제" : \`\${name} 선택\`}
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
    formatMoney(amount, { currency: "KRW", locale, short: true });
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
          <DialogTitle>{\`\${last.name} 요금제로 시작\`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <OrderSummary
            items={[
              {
                id: last.id,
                name: isOne ? last.name : \`\${last.name}, \${String(people)}명\`,
                note: period === "year" ? "연간 결제" : "월간 결제",
                amount: money(sum),
              },
            ]}
            parts={[["14일 무료 체험", money(-sum)]]}
            total={money(0)}
            totalLabel="오늘 결제 금액"
            note={
              period === "year"
                ? \`1월 1일부터 연 \${money(sum)}\`
                : \`1월 1일부터 월 \${money(sum)}\`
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
            무료 체험 시작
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
      label="전체 기능"
      current={best}
      items={[
        { id: "solo", label: "개인" },
        { id: "team", label: "팀" },
        { id: "company", label: "기업" },
      ]}
      rows={[
        {
          id: "projects",
          group: "협업",
          label: "프로젝트",
          values: {
            solo: "무제한",
            team: "무제한",
            company: "무제한",
          },
        },
        {
          id: "guests",
          group: "협업",
          label: "게스트",
          values: { solo: "3", team: "무제한", company: "무제한" },
        },
        {
          id: "history",
          group: "협업",
          label: "이력",
          values: { solo: "7일", team: "1년", company: "무제한" },
        },
        {
          id: "storage",
          group: "협업",
          label: "저장 용량",
          values: { solo: "10 GB", team: "1 TB", company: "5 TB" },
        },
        {
          id: "calendar",
          group: "협업",
          label: "공유 캘린더",
          values: { solo: false, team: true, company: true },
        },
        {
          id: "two-step",
          group: "보안",
          label: "2단계 인증",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "sso",
          group: "보안",
          label: "기업 계정 로그인",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "log",
          group: "보안",
          label: "감사 로그",
          values: { solo: false, team: "30일", company: "1년" },
        },
        {
          id: "email",
          group: "고객 지원",
          label: "이메일",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "phone",
          group: "고객 지원",
          label: "전화",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "reply",
          group: "고객 지원",
          label: "첫 답변",
          values: { solo: "2일", team: "1일", company: "4시간" },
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
              요금제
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
                label="팀 인원"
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
                  2개월 무료
                </Badge>
                <SegmentedControl
                  label="결제 주기"
                  options={[
                    { value: "month", label: "월간" },
                    { value: "year", label: "연간" },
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
              <CardTitle>전체 기능</CardTitle>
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
  const each = 12 * 500;
  const money = (amount: number) =>
    formatMoney(amount, { currency: "KRW", locale, short: true });
  // Fourteen of the 31 days are left.
  const due = Math.max(added, 0) * each * (14 / 31);
  const count = String(Math.abs(added));
  const change =
    added === 0
      ? "변경 없음"
      : added > 0
        ? added === 1
          ? "1명 추가"
          : \`\${count}명 추가\`
        : added === -1
          ? "1명 감소"
          : \`\${count}명 감소\`;
  return (
    <Card size="large" style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{\`\${"팀"} 요금제\`}</CardTitle>
        <CardDescription>{\`\${String(paid)}명\`}</CardDescription>
      </CardHeader>
      <Field>
        <FieldLabel>오늘부터 적용할 인원</FieldLabel>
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
              added < 0 ? "12월 31일까지 이용 가능" : "12월 18일부터 31일까지",
            amount: money(due),
          },
        ]}
        total={money(due)}
        totalLabel="오늘 결제 금액"
        note={\`1월 1일부터 월 \${money(people * each)}\`}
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
          {added < 0 ? "인원 줄이기" : "인원 추가"}
        </FeedbackButton>
      </CardFooter>
    </Card>
  );
}`}};export{e as default};