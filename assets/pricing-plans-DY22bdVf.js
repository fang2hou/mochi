var e={texts:{examplePlans:`方案與完整功能`,exampleGrowing:`團隊人數變動時`,title:`方案`,period:`計費週期`,monthly:`月繳`,yearly:`年繳`,twoFree:`2 個月免費`,people:`團隊人數`,solo:`個人`,team:`團隊`,company:`企業`,soloFor:`適合個人專案`,teamFor:`適合團隊共同規劃`,companyFor:`適合多個團隊協作`,bestFit:`最合適`,perMonth:`每月`,perPerson:`每人每月`,forPeople:(e,t)=>`${t} 人每月共 ${e}`,forOne:`供 1 人使用`,upTo25:`最多 25 人`,choose:e=>`選擇${e}方案`,yourPlan:`目前方案`,soloA:`無限專案數量`,soloB:`最多 3 位訪客`,soloC:`7 天歷史紀錄`,teamA:`包含個人方案所有功能`,teamB:`共用行事曆`,teamC:`無限訪客人數`,teamD:`1 年歷史紀錄`,companyA:`包含團隊方案所有功能`,companyB:`企業單一登入`,companyC:`稽核紀錄`,companyD:`4 小時內回覆`,allFunctions:`完整功能`,work:`團隊協作`,security:`安全性`,help:`支援`,projects:`專案`,guests:`訪客`,history:`歷史紀錄`,storage:`儲存空間`,calendar:`共用行事曆`,twoStep:`兩步驟驗證`,sso:`企業單一登入`,log:`稽核紀錄`,email:`電子郵件`,phone:`電話`,reply:`首次回覆`,unlimited:`無限制`,days7:`7 天`,days30:`30 天`,year1:`1 年`,workdays2:`2 天`,workday1:`1 天`,hours4:`4 小時`,startTitle:e=>`開始使用${e}方案`,itemFor:(e,t)=>`${e}方案，${t} 人`,paidMonthly:`按月計費`,paidYearly:`按年計費`,trial:`14 天免費試用`,dueToday:`今日應付`,thenMonth:e=>`1月1日起每月 ${e}`,thenYear:e=>`1月1日起每年 ${e}`,startTrial:`開始試用`,planOf:e=>`${e}方案`,peopleNow:e=>`${e} 人`,newPeople:`今日起人數`,more:e=>`新增 ${e} 人`,oneMore:`新增 1 人`,fewer:e=>`減少 ${e} 人`,oneFewer:`減少 1 人`,same:`人數不變`,rest:`12月18日至31日`,untilEnd:`12月31日前仍可使用`,nextMonth:e=>`1月1日起每月 ${e}`,addPeople:`新增人數`,removePeople:`減少人數`,currency:`TWD`,rate:30},code:{plans:`import { Check } from "lucide-react";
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
      name: "個人",
      audience: "適合個人專案",
      amount: 6 * 30,
      limit: 1,
      functions: ["無限專案數量", "最多 3 位訪客", "7 天歷史紀錄"],
    },
    {
      id: "team",
      name: "團隊",
      audience: "適合團隊共同規劃",
      amount: 12 * 30,
      limit: 25,
      functions: [
        "包含個人方案所有功能",
        "共用行事曆",
        "無限訪客人數",
        "1 年歷史紀錄",
      ],
    },
    {
      id: "company",
      name: "企業",
      audience: "適合多個團隊協作",
      amount: 18 * 30,
      limit: Number.POSITIVE_INFINITY,
      functions: [
        "包含團隊方案所有功能",
        "企業單一登入",
        "稽核紀錄",
        "4 小時內回覆",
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
    currency: "TWD",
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
      <CardTitle trailing={isBest && <Badge leading={null}>最合適</Badge>}>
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
        currency="TWD"
        per={limit === 1 ? "每月" : "每人每月"}
      />
      <span style={quiet}>
        <TextMorph
          text={
            limit === 1
              ? "供 1 人使用"
              : isTooSmall
                ? "最多 25 人"
                : \`\${String(people)} 人每月共 \${total}\`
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
        {isChosen ? "目前方案" : \`選擇\${name}方案\`}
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
    formatMoney(amount, { currency: "TWD", locale, short: true });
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
          <DialogTitle>{\`開始使用\${last.name}方案\`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <OrderSummary
            items={[
              {
                id: last.id,
                name: isOne
                  ? last.name
                  : \`\${last.name}方案，\${String(people)} 人\`,
                note: period === "year" ? "按年計費" : "按月計費",
                amount: money(sum),
              },
            ]}
            parts={[["14 天免費試用", money(-sum)]]}
            total={money(0)}
            totalLabel="今日應付"
            note={
              period === "year"
                ? \`1月1日起每年 \${money(sum)}\`
                : \`1月1日起每月 \${money(sum)}\`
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
            開始試用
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
      label="完整功能"
      current={best}
      items={[
        { id: "solo", label: "個人" },
        { id: "team", label: "團隊" },
        { id: "company", label: "企業" },
      ]}
      rows={[
        {
          id: "projects",
          group: "團隊協作",
          label: "專案",
          values: {
            solo: "無限制",
            team: "無限制",
            company: "無限制",
          },
        },
        {
          id: "guests",
          group: "團隊協作",
          label: "訪客",
          values: { solo: "3", team: "無限制", company: "無限制" },
        },
        {
          id: "history",
          group: "團隊協作",
          label: "歷史紀錄",
          values: { solo: "7 天", team: "1 年", company: "無限制" },
        },
        {
          id: "storage",
          group: "團隊協作",
          label: "儲存空間",
          values: { solo: "10 GB", team: "1 TB", company: "5 TB" },
        },
        {
          id: "calendar",
          group: "團隊協作",
          label: "共用行事曆",
          values: { solo: false, team: true, company: true },
        },
        {
          id: "two-step",
          group: "安全性",
          label: "兩步驟驗證",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "sso",
          group: "安全性",
          label: "企業單一登入",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "log",
          group: "安全性",
          label: "稽核紀錄",
          values: { solo: false, team: "30 天", company: "1 年" },
        },
        {
          id: "email",
          group: "支援",
          label: "電子郵件",
          values: { solo: true, team: true, company: true },
        },
        {
          id: "phone",
          group: "支援",
          label: "電話",
          values: { solo: false, team: false, company: true },
        },
        {
          id: "reply",
          group: "支援",
          label: "首次回覆",
          values: { solo: "2 天", team: "1 天", company: "4 小時" },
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
              方案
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
                label="團隊人數"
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
                  2 個月免費
                </Badge>
                <SegmentedControl
                  label="計費週期"
                  options={[
                    { value: "month", label: "月繳" },
                    { value: "year", label: "年繳" },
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
              <CardTitle>完整功能</CardTitle>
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
  const each = 12 * 30;
  const money = (amount: number) =>
    formatMoney(amount, { currency: "TWD", locale, short: true });
  // Fourteen of the 31 days are left.
  const due = Math.max(added, 0) * each * (14 / 31);
  const count = String(Math.abs(added));
  const change =
    added === 0
      ? "人數不變"
      : added > 0
        ? added === 1
          ? "新增 1 人"
          : \`新增 \${count} 人\`
        : added === -1
          ? "減少 1 人"
          : \`減少 \${count} 人\`;
  return (
    <Card size="large" style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{\`\${"團隊"}方案\`}</CardTitle>
        <CardDescription>{\`\${String(paid)} 人\`}</CardDescription>
      </CardHeader>
      <Field>
        <FieldLabel>今日起人數</FieldLabel>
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
            note: added < 0 ? "12月31日前仍可使用" : "12月18日至31日",
            amount: money(due),
          },
        ]}
        total={money(due)}
        totalLabel="今日應付"
        note={\`1月1日起每月 \${money(people * each)}\`}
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
          {added < 0 ? "減少人數" : "新增人數"}
        </FeedbackButton>
      </CardFooter>
    </Card>
  );
}`}};export{e as default};