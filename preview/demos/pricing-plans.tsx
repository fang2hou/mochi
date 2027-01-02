import { Check } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Comparison } from "../../registry/ui/comparison";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { formatMoney } from "../../registry/ui/money-format";
import { NumberField } from "../../registry/ui/number-field";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page } from "../../registry/ui/page";
import { Price } from "../../registry/ui/price";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import { TextMorph } from "../../registry/ui/text-morph";
import { useUiLocale } from "../../registry/ui/ui-text";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "料金プラン", zh: "方案", en: "Plans" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    examplePlans: "料金プランと機能一覧",
    exampleGrowing: "チームの人数が変わるとき",
    title: "料金プラン",
    period: "支払い周期",
    monthly: "月払い",
    yearly: "年払い",
    twoFree: "2か月分無料",
    people: "チームの人数",
    solo: "個人",
    team: "チーム",
    company: "法人",
    soloFor: "個人のプロジェクトに",
    teamFor: "チームでの計画と進行に",
    companyFor: "複数チームの横断管理に",
    bestFit: "最適",
    perMonth: "月額",
    perPerson: "1人あたり月額",
    forPeople: (sum: string, n: string) => `${n}人で月額${sum}`,
    forOne: "1人向け",
    upTo25: "25人まで",
    choose: (plan: string) => `${plan}を選択`,
    yourPlan: "選択中のプラン",
    soloA: "プロジェクト数無制限",
    soloB: "ゲスト3人まで",
    soloC: "7日間の履歴",
    teamA: "個人の全機能",
    teamB: "共有カレンダー",
    teamC: "ゲスト数無制限",
    teamD: "1年間の履歴",
    companyA: "チームの全機能",
    companyB: "シングルサインオン",
    companyC: "監査ログ",
    companyD: "4時間以内に返信",
    allFunctions: "すべての機能",
    work: "共同作業",
    security: "セキュリティ",
    help: "サポート",
    projects: "プロジェクト",
    guests: "ゲスト",
    history: "履歴",
    storage: "ストレージ",
    calendar: "共有カレンダー",
    twoStep: "2段階認証",
    sso: "シングルサインオン",
    log: "監査ログ",
    email: "メール",
    phone: "電話",
    reply: "初回返信",
    unlimited: "無制限",
    days7: "7日間",
    days30: "30日間",
    year1: "1年間",
    workdays2: "2日",
    workday1: "1日",
    hours4: "4時間",
    startTitle: (plan: string) => `${plan}で始める`,
    itemFor: (plan: string, n: string) => `${plan}（${n}人）`,
    paidMonthly: "月払い",
    paidYearly: "年払い",
    trial: "14日間無料トライアル",
    dueToday: "本日のお支払い",
    thenMonth: (sum: string) => `1月1日以降、月額${sum}`,
    thenYear: (sum: string) => `1月1日以降、年額${sum}`,
    startTrial: "トライアルを開始",
    planOf: (plan: string) => `${plan}プラン`,
    peopleNow: (n: string) => `${n}人`,
    newPeople: "本日からの人数",
    more: (n: string) => `${n}人追加`,
    oneMore: "1人追加",
    fewer: (n: string) => `${n}人削減`,
    oneFewer: "1人削減",
    same: "変更なし",
    rest: "12月18日から31日分",
    untilEnd: "12月31日まで利用可能",
    nextMonth: (sum: string) => `1月1日以降、月額${sum}`,
    addPeople: "人数を追加",
    removePeople: "人数を減らす",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    examplePlans: "方案与全部功能",
    exampleGrowing: "团队人数变化时",
    title: "方案",
    period: "计费周期",
    monthly: "按月",
    yearly: "按年",
    twoFree: "2 个月免费",
    people: "团队人数",
    solo: "个人",
    team: "团队",
    company: "企业",
    soloFor: "适合个人项目",
    teamFor: "适合团队协作规划",
    companyFor: "适合多团队协同",
    bestFit: "最合适",
    perMonth: "每月",
    perPerson: "每人每月",
    forPeople: (sum: string, n: string) => `${n} 人每月共 ${sum}`,
    forOne: "限 1 人使用",
    upTo25: "最多 25 人",
    choose: (plan: string) => `选择${plan}方案`,
    yourPlan: "当前方案",
    soloA: "不限项目数量",
    soloB: "最多 3 位访客",
    soloC: "7 天历史记录",
    teamA: "包含个人方案全部功能",
    teamB: "共享日历",
    teamC: "不限访客人数",
    teamD: "1 年历史记录",
    companyA: "包含团队方案全部功能",
    companyB: "企业单点登录",
    companyC: "审计日志",
    companyD: "4 小时内响应",
    allFunctions: "全部功能",
    work: "团队协作",
    security: "安全",
    help: "支持",
    projects: "项目",
    guests: "访客",
    history: "历史记录",
    storage: "存储空间",
    calendar: "共享日历",
    twoStep: "两步验证",
    sso: "企业单点登录",
    log: "审计日志",
    email: "电子邮件",
    phone: "电话",
    reply: "首次响应",
    unlimited: "不限",
    days7: "7 天",
    days30: "30 天",
    year1: "1 年",
    workdays2: "2 天",
    workday1: "1 天",
    hours4: "4 小时",
    startTitle: (plan: string) => `开始使用${plan}方案`,
    itemFor: (plan: string, n: string) => `${plan}方案，${n} 人`,
    paidMonthly: "按月付费",
    paidYearly: "按年付费",
    trial: "14 天免费试用",
    dueToday: "今日应付",
    thenMonth: (sum: string) => `1 月 1 日起每月 ${sum}`,
    thenYear: (sum: string) => `1 月 1 日起每年 ${sum}`,
    startTrial: "开始试用",
    planOf: (plan: string) => `${plan}方案`,
    peopleNow: (n: string) => `${n} 人`,
    newPeople: "今日起人数",
    more: (n: string) => `增加 ${n} 人`,
    oneMore: "增加 1 人",
    fewer: (n: string) => `减少 ${n} 人`,
    oneFewer: "减少 1 人",
    same: "人数不变",
    rest: "12 月 18 日至 31 日",
    untilEnd: "12 月 31 日前仍可使用",
    nextMonth: (sum: string) => `1 月 1 日起每月 ${sum}`,
    addPeople: "增加人数",
    removePeople: "减少人数",
    currency: "CNY",
    rate: 5,
  },
  en: {
    examplePlans: "Plans and features",
    exampleGrowing: "When the team grows",
    title: "Plans",
    period: "Billing period",
    monthly: "Monthly",
    yearly: "Yearly",
    twoFree: "2 months free",
    people: "People on your team",
    solo: "Solo",
    team: "Team",
    company: "Company",
    soloFor: "For your own projects",
    teamFor: "For planning together",
    companyFor: "For multiple teams",
    bestFit: "Best fit",
    perMonth: "a month",
    perPerson: "per person a month",
    forPeople: (sum: string, n: string) => `${sum} a month for ${n} people`,
    forOne: "For 1 person",
    upTo25: "Up to 25 people",
    choose: (plan: string) => `Choose ${plan}`,
    yourPlan: "Your plan",
    soloA: "Unlimited projects",
    soloB: "3 guests",
    soloC: "7 days of history",
    teamA: "Everything in Solo",
    teamB: "Shared calendar",
    teamC: "Unlimited guests",
    teamD: "1 year of history",
    companyA: "Everything in Team",
    companyB: "Company sign-in",
    companyC: "Audit log",
    companyD: "Reply within 4 hours",
    allFunctions: "All features",
    work: "Working together",
    security: "Security",
    help: "Support",
    projects: "Projects",
    guests: "Guests",
    history: "History",
    storage: "Storage",
    calendar: "Shared calendar",
    twoStep: "Two-step sign-in",
    sso: "Company sign-in",
    log: "Audit log",
    email: "Email",
    phone: "Phone",
    reply: "First reply",
    unlimited: "Unlimited",
    days7: "7 days",
    days30: "30 days",
    year1: "1 year",
    workdays2: "2 days",
    workday1: "1 day",
    hours4: "4 hours",
    startTitle: (plan: string) => `Start with ${plan}`,
    itemFor: (plan: string, n: string) => `${plan}, ${n} people`,
    paidMonthly: "Billed monthly",
    paidYearly: "Billed yearly",
    trial: "14 days free",
    dueToday: "Due today",
    thenMonth: (sum: string) => `From Jan 1, ${sum} a month`,
    thenYear: (sum: string) => `From Jan 1, ${sum} a year`,
    startTrial: "Start free trial",
    planOf: (plan: string) => `${plan} plan`,
    peopleNow: (n: string) => `${n} people`,
    newPeople: "People from today",
    more: (n: string) => `${n} more people`,
    oneMore: "1 more person",
    fewer: (n: string) => `${n} fewer people`,
    oneFewer: "1 fewer person",
    same: "No change",
    rest: "Dec 18 to 31",
    untilEnd: "Access until Dec 31",
    nextMonth: (sum: string) => `From Jan 1, ${sum} a month`,
    addPeople: "Add people",
    removePeople: "Remove people",
    currency: "USD",
    rate: 1,
  },
});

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
  const t = useTexts(texts);
  return [
    {
      id: "solo",
      name: t.solo,
      audience: t.soloFor,
      amount: 6 * t.rate,
      limit: 1,
      functions: [t.soloA, t.soloB, t.soloC],
    },
    {
      id: "team",
      name: t.team,
      audience: t.teamFor,
      amount: 12 * t.rate,
      limit: 25,
      functions: [t.teamA, t.teamB, t.teamC, t.teamD],
    },
    {
      id: "company",
      name: t.company,
      audience: t.companyFor,
      amount: 18 * t.rate,
      limit: Number.POSITIVE_INFINITY,
      functions: [t.companyA, t.companyB, t.companyC, t.companyD],
    },
  ];
}

// Who pays for a year pays for ten months of it.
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  const { name, audience, amount, limit, functions } = plan;
  const own = perMonth(amount, period);
  const isTooSmall = people > limit;
  const total = formatMoney(own * people, {
    currency: t.currency,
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
      <CardTitle trailing={isBest && <Badge leading={null}>{t.bestFit}</Badge>}>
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
        currency={t.currency}
        per={limit === 1 ? t.perMonth : t.perPerson}
      />
      <span style={quiet}>
        <TextMorph
          text={
            limit === 1
              ? t.forOne
              : isTooSmall
                ? t.upTo25
                : t.forPeople(total, String(people))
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
        {isChosen ? t.yourPlan : t.choose(name)}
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  const { state, run } = useFeedback();
  // What was asked last stays while the dialog closes.
  const [last, setLast] = useState(plan);
  if (plan !== undefined && plan !== last) setLast(plan);
  if (last === undefined) return null;
  const money = (amount: number) =>
    formatMoney(amount, { currency: t.currency, locale, short: true });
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
          <DialogTitle>{t.startTitle(last.name)}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <OrderSummary
            items={[
              {
                id: last.id,
                name: isOne ? last.name : t.itemFor(last.name, String(people)),
                note: period === "year" ? t.paidYearly : t.paidMonthly,
                amount: money(sum),
              },
            ]}
            parts={[[t.trial, money(-sum)]]}
            total={money(0)}
            totalLabel={t.dueToday}
            note={
              period === "year"
                ? t.thenYear(money(sum))
                : t.thenMonth(money(sum))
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
            {t.startTrial}
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AllFunctions({ best }: { readonly best: PlanId }) {
  const t = useTexts(texts);
  return (
    <Comparison
      stickyHead
      label={t.allFunctions}
      current={best}
      items={[
        { id: "solo", label: t.solo },
        { id: "team", label: t.team },
        { id: "company", label: t.company },
      ]}
      rows={[
        {
          id: "projects",
          group: t.work,
          label: t.projects,
          values: {
            solo: t.unlimited,
            team: t.unlimited,
            company: t.unlimited,
          },
        },
        {
          id: "guests",
          group: t.work,
          label: t.guests,
          values: { solo: "3", team: t.unlimited, company: t.unlimited },
        },
        {
          id: "history",
          group: t.work,
          label: t.history,
          values: { solo: t.days7, team: t.year1, company: t.unlimited },
        },
        {
          id: "storage",
          group: t.work,
          label: t.storage,
          values: { solo: "10 GB", team: "1 TB", company: "5 TB" },
        },
        {
          id: "calendar",
          group: t.work,
          label: t.calendar,
          values: { solo: false, team: true, company: true },
        },
        {
          id: "two-step",
          group: t.security,
          label: t.twoStep,
          values: { solo: true, team: true, company: true },
        },
        {
          id: "sso",
          group: t.security,
          label: t.sso,
          values: { solo: false, team: false, company: true },
        },
        {
          id: "log",
          group: t.security,
          label: t.log,
          values: { solo: false, team: t.days30, company: t.year1 },
        },
        {
          id: "email",
          group: t.help,
          label: t.email,
          values: { solo: true, team: true, company: true },
        },
        {
          id: "phone",
          group: t.help,
          label: t.phone,
          values: { solo: false, team: false, company: true },
        },
        {
          id: "reply",
          group: t.help,
          label: t.reply,
          values: { solo: t.workdays2, team: t.workday1, company: t.hours4 },
        },
      ]}
    />
  );
}

function Plans() {
  const t = useTexts(texts);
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
              {t.title}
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
                label={t.people}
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
                  {t.twoFree}
                </Badge>
                <SegmentedControl
                  label={t.period}
                  options={[
                    { value: "month", label: t.monthly },
                    { value: "year", label: t.yearly },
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
              <CardTitle>{t.allFunctions}</CardTitle>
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

function TeamGrows() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const { state, run } = useFeedback();
  const [paid, setPaid] = useState(8);
  const [people, setPeople] = useState(12);
  const added = people - paid;
  const each = 12 * t.rate;
  const money = (amount: number) =>
    formatMoney(amount, { currency: t.currency, locale, short: true });
  // Fourteen of the 31 days are left.
  const due = Math.max(added, 0) * each * (14 / 31);
  const count = String(Math.abs(added));
  const change =
    added === 0
      ? t.same
      : added > 0
        ? added === 1
          ? t.oneMore
          : t.more(count)
        : added === -1
          ? t.oneFewer
          : t.fewer(count);
  return (
    <Card size="large" style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.planOf(t.team)}</CardTitle>
        <CardDescription>{t.peopleNow(String(paid))}</CardDescription>
      </CardHeader>
      <Field>
        <FieldLabel>{t.newPeople}</FieldLabel>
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
            note: added < 0 ? t.untilEnd : t.rest,
            amount: money(due),
          },
        ]}
        total={money(due)}
        totalLabel={t.dueToday}
        note={t.nextMonth(money(people * each))}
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
          {added < 0 ? t.removePeople : t.addPeople}
        </FeedbackButton>
      </CardFooter>
    </Card>
  );
}

export default function PricingPlansDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.examplePlans} flush of={Plans} />
      <Example title={t.exampleGrowing} ground="desk" of={TeamGrows} />
    </Examples>
  );
}
