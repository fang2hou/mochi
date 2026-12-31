import {
  BedDouble,
  Brush,
  CarTaxiFront,
  type LucideIcon,
  TrainFront,
  UtensilsCrossed,
} from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../registry/ui/accordion";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardMedia,
  CardTitle,
} from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { InlineMeta } from "../../registry/ui/metadata";
import { formatMoney } from "../../registry/ui/money-format";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../../registry/ui/navigation-menu";
import { Notice } from "../../registry/ui/notice";
import { Page } from "../../registry/ui/page";
import { Price } from "../../registry/ui/price";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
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
  title: { ja: "ランディングページ", zh: "落地页", en: "Landing page" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    examplePage: "ランディングページ",
    exampleOutcomes: "登録結果の表示",
    name: "Small Hours",
    menu: "メインナビゲーション",
    how: "仕組み",
    prices: "料金",
    questions: "よくある質問",
    headline: "領収書は、朝までに整理",
    lead: "写真を撮ったら、あとは眠るだけ。夜のあいだに決済や案件と自動で照合されます。",
    start: "無料で始める",
    seeHow: "仕組みを見る",
    greeting: "おはようございます",
    overnight: "夜間に46件を整理済み",
    twoLeft: "確認2件",
    oneLeft: "確認1件",
    noneLeft: "整理完了",
    taxi: "タクシー、22:40",
    whichProject: "どの案件ですか？",
    officeMove: "オフィス移転",
    springFair: "春の展示会",
    dinner: "会食（4名）",
    whoCame: "同席者は誰ですか？",
    clients: "取引先",
    colleagues: "社内",
    train: "展示会への電車",
    hotel: "ホテル、2泊",
    paint: "塗料と刷毛",
    send: "経理へ送る",
    sent: "経理へ送信済み",
    evening: "夕方",
    eveningText: "手元の領収書をそのまま撮影します。しわがあっても構いません。",
    night: "夜間",
    nightText: "内容を自動で読み取り、カード明細や予定表と照合します。",
    morning: "翌朝",
    morningText: "残るのは確認が2、3件だけ。コーヒーを飲みながら片づきます。",
    fact1: (n: string) => `${n}分`,
    fact1Text: "1日あたりの経費処理時間",
    fact2: (n: string) => `${n}`,
    fact2Text: "対応通貨、当日のレートで換算",
    fact3: (n: string) => `${n}年`,
    fact3Text: "すべての写真を保管",
    question1: "文字が読めない領収書はどうなりますか？",
    answer1: "翌朝の確認リストに入ります。推測で処理することはありません。",
    question2: "領収書は誰が見られますか？",
    answer2:
      "ご自身と招待したメンバーだけです。写真は暗号化され、他の目的には一切使われません。",
    question3: "使っている会計ソフトと連携できますか？",
    answer3:
      "はい。主要な会計ソフトで読み込める形式で書き出せるほか、税理士や経理担当者へメールで送ることもできます。",
    question4: "無料トライアルが終わるとどうなりますか？",
    answer4:
      "プランを選ばない限り課金されません。追加したデータはその後もすべてダウンロードできます。",
    lastCall: "今夜から試す",
    trial: "14日間無料、カード登録は不要",
    perPerson: "1人あたり月額",
    startTitle: "無料で始める",
    email: "仕事用メールアドレス",
    emailHint: "mei@example.com",
    emailWrong: "mei@example.com の形式で入力してください",
    sendLink: "リンクを送信",
    sentTitle: "メールをご確認ください",
    sentText: (email: string) =>
      `${email} に送信したリンクの有効期限は1時間です。`,
    knownTitle: "すでにアカウントがあります",
    knownText: (email: string) =>
      `代わりにログイン用リンクを ${email} に送信しました。`,
    failedTitle: "リンクを送信できませんでした",
    failedText:
      "入力したアドレスはそのまま残っています。もう一度お試しください。",
    tryAgain: "再試行",
    done: "完了",
    outcome: "結果",
    outcomeSent: "送信済み",
    outcomeKnown: "登録済み",
    outcomeFailed: "失敗",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    examplePage: "落地页",
    exampleOutcomes: "注册的几种结果",
    name: "Small Hours",
    menu: "主导航",
    how: "使用方式",
    prices: "价格",
    questions: "常见问题",
    headline: "收据今晚拍，明早整理好",
    lead: "睡前拍张照就好。夜里每张收据都会自动匹配付款记录与所属项目。",
    start: "免费开始",
    seeHow: "了解使用方式",
    greeting: "早上好",
    overnight: "夜间已整理 46 张",
    twoLeft: "2 项待确认",
    oneLeft: "1 项待确认",
    noneLeft: "整理完成",
    taxi: "出租车，22:40",
    whichProject: "归入哪个项目？",
    officeMove: "办公室搬迁",
    springFair: "春季展会",
    dinner: "四人晚餐",
    whoCame: "有哪些人参加？",
    clients: "客户",
    colleagues: "同事",
    train: "前往展会的高铁",
    hotel: "酒店，2 晚",
    paint: "涂料与刷子",
    send: "发送给财务",
    sent: "已发送给财务",
    evening: "傍晚",
    eveningText: "随手拍下收据即可。有点褶皱也没关系。",
    night: "夜间",
    nightText: "系统逐张识别内容，并与银行卡账单和日程自动比对。",
    morning: "早晨",
    morningText: "只剩两三个问题待确认。喝杯咖啡的工夫就能处理完。",
    fact1: (n: string) => `${n} 分钟`,
    fact1Text: "每天处理全部开销所需时间",
    fact2: (n: string) => `${n}`,
    fact2Text: "支持币种，按当日汇率折算",
    fact3: (n: string) => `${n} 年`,
    fact3Text: "所有照片长期归档保存",
    question1: "收据字迹看不清怎么办？",
    answer1: "系统会在第二天早上请你确认，不会自行猜测。",
    question2: "谁能看到我的收据？",
    answer2: "只有你和你邀请的人。照片全程加密，绝不用于任何其他用途。",
    question3: "支持我们现有的财务软件吗？",
    answer3: "支持。你可以导出主流财务软件通用的文件，或直接通过邮件发给会计。",
    question4: "试用期结束后会怎样？",
    answer4:
      "除非你主动选择方案，否则不会产生任何费用。你添加过的所有内容仍可随时下载。",
    lastCall: "今晚就试试",
    trial: "免费试用 14 天，无需绑定银行卡",
    perPerson: "每人每月",
    startTitle: "免费开始",
    email: "工作邮箱",
    emailHint: "linwei@example.com",
    emailWrong: "请输入有效邮箱，例如 linwei@example.com",
    sendLink: "发送链接",
    sentTitle: "请查收邮件",
    sentText: (email: string) => `已发送至 ${email} 的链接在 1 小时内有效。`,
    knownTitle: "你已有账号",
    knownText: (email: string) => `我们已改为向 ${email} 发送登录链接。`,
    failedTitle: "链接未能发出",
    failedText: "你填写的邮箱仍在，请再试一次。",
    tryAgain: "重试",
    done: "完成",
    outcome: "结果",
    outcomeSent: "已发送",
    outcomeKnown: "已注册",
    outcomeFailed: "失败",
    currency: "CNY",
    rate: 5,
  },
  en: {
    examplePage: "Landing page",
    exampleOutcomes: "Sign-up outcomes",
    name: "Small Hours",
    menu: "Main navigation",
    how: "How it works",
    prices: "Pricing",
    questions: "Questions",
    headline: "Your receipts, sorted by morning",
    lead: "Take a photo and go to bed. Overnight, every receipt is matched to its payment and project.",
    start: "Start free",
    seeHow: "How it works",
    greeting: "Good morning",
    overnight: "46 sorted overnight",
    twoLeft: "2 questions",
    oneLeft: "1 question",
    noneLeft: "All sorted",
    taxi: "Taxi, 10:40 PM",
    whichProject: "Which project?",
    officeMove: "Office move",
    springFair: "Spring fair",
    dinner: "Dinner for four",
    whoCame: "Who was there?",
    clients: "Clients",
    colleagues: "Colleagues",
    train: "Train to the fair",
    hotel: "Hotel, 2 nights",
    paint: "Paint and brushes",
    send: "Send to accounting",
    sent: "Sent to accounting",
    evening: "In the evening",
    eveningText: "Photograph receipts wherever they turn up. Crumpled is fine.",
    night: "At night",
    nightText: "Each one is read and matched with your card and calendar.",
    morning: "In the morning",
    morningText: "Two or three questions remain. Answer them over coffee.",
    fact1: (n: string) => `${n} min`,
    fact1Text: "a day for all your expenses",
    fact2: (n: string) => `${n}`,
    fact2Text: "currencies, at the rate of the day",
    fact3: (n: string) => `${n} years`,
    fact3Text: "every photo stays on file",
    question1: "What if a receipt is unreadable?",
    answer1: "We ask you about it in the morning. Nothing is guessed.",
    question2: "Who can see my receipts?",
    answer2:
      "Only you and the people you invite. Photos are encrypted and never used for anything else.",
    question3: "Does it work with my accounting software?",
    answer3:
      "Yes. Export receipts in a file any common program can read, or email them straight to your accountant.",
    question4: "What happens after the trial?",
    answer4:
      "Nothing, unless you choose a plan. You can still download everything you added.",
    lastCall: "Try it tonight",
    trial: "14 days free, no card needed",
    perPerson: "per person a month",
    startTitle: "Start free",
    email: "Work email",
    emailHint: "maya@example.com",
    emailWrong: "Enter an address like maya@example.com",
    sendLink: "Send link",
    sentTitle: "Check your email",
    sentText: (email: string) =>
      `The link sent to ${email} works for one hour.`,
    knownTitle: "You already have an account",
    knownText: (email: string) => `We sent a sign-in link to ${email} instead.`,
    failedTitle: "Couldn't send the link",
    failedText: "Your address is still here. Please try again.",
    tryAgain: "Try again",
    done: "Done",
    outcome: "Result",
    outcomeSent: "Sent",
    outcomeKnown: "Existing",
    outcomeFailed: "Failed",
    currency: "USD",
    rate: 1,
  },
});

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
  textAlign: "center",
} as const;

const quiet = {
  margin: 0,
  color: "var(--color-text-2)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

interface Receipt {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly name: string;
  readonly amount: number;
  readonly project?: string;
  readonly question?: string;
  readonly choices?: readonly string[];
}

function useReceipts(): readonly Receipt[] {
  const t = useTexts(texts);
  return [
    {
      id: "taxi",
      icon: CarTaxiFront,
      name: t.taxi,
      amount: 38,
      question: t.whichProject,
      choices: [t.officeMove, t.springFair],
    },
    {
      id: "dinner",
      icon: UtensilsCrossed,
      name: t.dinner,
      amount: 164,
      question: t.whoCame,
      choices: [t.clients, t.colleagues],
    },
    {
      id: "train",
      icon: TrainFront,
      name: t.train,
      amount: 72,
      project: t.springFair,
    },
    {
      id: "hotel",
      icon: BedDouble,
      name: t.hotel,
      amount: 286,
      project: t.springFair,
    },
    {
      id: "paint",
      icon: Brush,
      name: t.paint,
      amount: 54,
      project: t.officeMove,
    },
  ];
}

// The product itself: what the night has sorted, and the two questions it leaves.
function Morning() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const receipts = useReceipts();
  const [answers, setAnswers] = useState<Readonly<Record<string, string>>>({});
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const open = receipts.filter(
    ({ id, project }) => (project ?? answers[id]) === undefined,
  ).length;
  return (
    <Card style={{ width: "100%", boxShadow: "var(--shadow-popover)" }}>
      <div style={{ display: "grid", gap: "var(--space-2)" }}>
        <strong
          style={{
            color: "var(--color-text-strong)",
            fontSize: "var(--text-title)",
            lineHeight: "var(--leading-title)",
          }}
        >
          {t.greeting}
        </strong>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "var(--space-2) var(--space-6)",
          }}
        >
          <span style={{ ...quiet, fontSize: "var(--text-note)" }}>
            {t.overnight}
          </span>
          <Badge tone={open === 0 ? "success" : "warning"}>
            {open === 0 ? t.noneLeft : open === 1 ? t.oneLeft : t.twoLeft}
          </Badge>
        </div>
      </div>
      <List divided style={{ marginInline: "calc(var(--space-8) * -1)" }}>
        {receipts.map(({ id, icon, name, amount, project, ...ask }) => {
          const answer = project ?? answers[id];
          const sum = formatMoney(amount * t.rate, {
            currency: t.currency,
            locale,
            short: true,
          });
          return (
            <ListItem key={id}>
              <ListRow render={<div />}>
                <Icon icon={icon} sign />
                <ListText
                  title={name}
                  description={
                    <InlineMeta items={[sum, answer ?? ask.question]} uniform />
                  }
                  status={
                    answer === undefined ? (
                      <span
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "var(--group-gap)",
                        }}
                      >
                        {ask.choices?.map((choice) => (
                          <Button
                            key={choice}
                            tone="secondary"
                            size="compact"
                            onClick={() =>
                              setAnswers({ ...answers, [id]: choice })
                            }
                          >
                            {choice}
                          </Button>
                        ))}
                      </span>
                    ) : (
                      <DrawnCheck
                        style={{ color: "var(--color-success-sign)" }}
                      />
                    )
                  }
                />
              </ListRow>
            </ListItem>
          );
        })}
      </List>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <FeedbackButton
          tone="secondary"
          feedback={state}
          disabled={open > 0 || isSent}
          onClick={() =>
            void run(async () => {
              await new Promise((resolve) => {
                window.setTimeout(resolve, 1200);
              });
              setIsSent(true);
            })
          }
        >
          {isSent ? t.sent : t.send}
        </FeedbackButton>
      </div>
    </Card>
  );
}

interface WindowProps {
  readonly time: "evening" | "night" | "morning";
}

// The same desk three times: a heap of receipts becomes one stack.
function Window({ time }: WindowProps) {
  const sky = { evening: "#e8a87c", night: "#2f3b55", morning: "#cfe3e2" }[
    time
  ];
  const wall = { evening: "#7b4b3a", night: "#1d2536", morning: "#f3ead9" }[
    time
  ];
  const frame = { evening: "#5c372b", night: "#141a27", morning: "#d9c7a6" }[
    time
  ];
  const paper = { evening: "#fbeeda", night: "#c9d0dd", morning: "#fffdf8" }[
    time
  ];
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill={wall} />
      <rect x="76" y="18" width="168" height="112" rx="6" fill={frame} />
      <rect x="84" y="26" width="152" height="96" rx="2" fill={sky} />
      {time === "evening" && (
        <path fill="#f6d68c" d="M96 122a26 26 0 0 1 52 0Z" />
      )}
      {time === "night" && (
        <>
          <path
            fill="#f3e6bf"
            d="M203 36a15 15 0 1 0 13 24 17 17 0 0 1-13-24Z"
          />
          <g fill="#f3e6bf">
            <circle cx="106" cy="48" r="1.8" />
            <circle cx="132" cy="64" r="1.8" />
            <circle cx="146" cy="40" r="1.8" />
            <circle cx="112" cy="98" r="1.8" />
          </g>
        </>
      )}
      {time === "morning" && <circle cx="198" cy="51" r="15" fill="#f4c95d" />}
      <path
        fill={sky}
        stroke={frame}
        strokeWidth="6"
        d="M160 24v100M82 78h156"
      />
      <rect y="164" width="320" height="36" fill={frame} />
      {time === "evening" && (
        <g fill={paper} stroke={frame} strokeWidth="1.5">
          <path d="m108 150 30-9 5 20-30 7Z" />
          <path d="m150 138 24 6-6 22-24-6Z" />
          <path d="m178 152 32-6 3 17-32 5Z" />
          <path d="m132 154 28 2-2 12-28-1Z" />
          <path d="m196 134 18 12-9 14-18-11Z" />
        </g>
      )}
      {time === "night" && (
        <g fill={paper} stroke={frame} strokeWidth="1.5">
          <path d="m104 152 28-7 4 16-28 6Z" />
          <path d="m126 156 24 1-1 10-24-1Z" />
          <path d="M184 160h44v7h-44ZM184 153h44v7h-44ZM184 146h44v7h-44Z" />
        </g>
      )}
      {time === "morning" && (
        <>
          <g fill={paper} stroke={frame} strokeWidth="1.5">
            <path d="M176 160h50v7h-50ZM176 153h50v7h-50ZM176 146h50v7h-50ZM176 139h50v7h-50ZM176 132h50v7h-50Z" />
          </g>
          <path
            fill="none"
            stroke="#c96f4a"
            strokeWidth="5"
            d="M126 145h8a7 7 0 0 1 0 14h-8"
          />
          <path
            fill="#c96f4a"
            d="M98 138h30v18a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11Z"
          />
        </>
      )}
    </svg>
  );
}

interface FactProps {
  readonly figure: string;
  readonly children: ReactNode;
}

function Fact({ figure, children }: FactProps) {
  return (
    <div
      style={{
        display: "grid",
        alignContent: "start",
        justifyItems: "center",
        gap: "var(--space-2)",
      }}
    >
      <dt
        style={{
          order: 1,
          maxWidth: 200,
          textWrap: "var(--centered-wrap)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {children}
      </dt>
      <dd
        style={{
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-figure)",
          lineHeight: "var(--leading-figure)",
          fontWeight: 700,
        }}
      >
        {figure}
      </dd>
    </div>
  );
}

type Outcome = "sent" | "known" | "failed";

// Stands in for your server.
function register(email: string): Promise<Outcome> {
  return new Promise((resolve) => {
    window.setTimeout(
      () => resolve(email.startsWith("maya@") ? "known" : "sent"),
      1200,
    );
  });
}

interface AnswerProps {
  readonly outcome: Outcome;
  readonly email: string;
}

function Answer({ outcome, email }: AnswerProps) {
  const t = useTexts(texts);
  if (outcome === "failed")
    return (
      <Notice tone="danger" title={t.failedTitle}>
        {t.failedText}
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title={t.knownTitle}>{t.knownText(email)}</Notice>
  ) : (
    <Notice tone="success" title={t.sentTitle}>
      {t.sentText(email)}
    </Notice>
  );
}

interface EmailFieldProps {
  readonly value: string;
  readonly isWrong: boolean;
  readonly onValueChange: (value: string) => void;
}

function EmailField({ value, isWrong, onValueChange }: EmailFieldProps) {
  const t = useTexts(texts);
  return (
    <Field invalid={isWrong}>
      <FieldLabel>{t.email}</FieldLabel>
      <Input
        type="email"
        autoComplete="email"
        placeholder={t.emailHint}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
      <FieldMessage error={isWrong ? t.emailWrong : undefined} />
    </Field>
  );
}

interface StartDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

function StartDialog({ open, onOpenChange }: StartDialogProps) {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const [email, setEmail] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>();
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) setOutcome(undefined);
      }}
    >
      <DialogContent size="small">
        <form
          noValidate
          style={{ display: "contents" }}
          onSubmit={(event) => {
            event.preventDefault();
            if (!/^\S+@\S+\.\S+$/.test(email)) {
              setIsWrong(true);
              return;
            }
            void run(async () => {
              setOutcome(await register(email));
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>{t.startTitle}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody>
            <ContentTransition value={outcome ?? "ask"}>
              {outcome === undefined ? (
                <EmailField
                  value={email}
                  isWrong={isWrong}
                  onValueChange={(next) => {
                    setEmail(next);
                    setIsWrong(false);
                  }}
                />
              ) : (
                <Answer outcome={outcome} email={email} />
              )}
            </ContentTransition>
          </DialogBody>
          <DialogFooter>
            {outcome === undefined ? (
              <FeedbackButton type="submit" tone="primary" feedback={state}>
                {t.sendLink}
              </FeedbackButton>
            ) : (
              <Button tone="primary" onClick={() => onOpenChange(false)}>
                {t.done}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function LandingPage() {
  const t = useTexts(texts);
  const isPhone = useNarrow(600);
  const [isStarting, setIsStarting] = useState(false);
  const how = useRef<HTMLElement>(null);
  const questions = useRef<HTMLElement>(null);
  const prices = useRef<HTMLElement>(null);
  const goTo = (section: typeof how) =>
    section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const start = () => setIsStarting(true);
  const section = {
    ...column,
    gap: "var(--space-12)",
    scrollMarginTop: "var(--space-8)",
  } as const;
  return (
    <div style={{ height: 760 }}>
      <Page>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              color: "var(--color-text-strong)",
              fontSize: "var(--text-subtitle)",
              lineHeight: "var(--leading-subtitle)",
              whiteSpace: "nowrap",
            }}
          >
            {t.name}
          </strong>
          <NavigationMenu
            label={t.menu}
            align="end"
            style={{ textAlign: isPhone ? "end" : undefined }}
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(how)}
                >
                  {t.how}
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(questions)}
                >
                  {t.questions}
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(prices)}
                >
                  {t.prices}
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </header>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              gap: isPhone ? 56 : 72,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-16) 0 var(--space-16) var(--space-8)",
            }}
          >
            <section
              style={{
                ...column,
                alignItems: "center",
                gap: "var(--space-12)",
                textAlign: "center",
              }}
            >
              <h2
                style={{
                  maxWidth: 560,
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: `calc(var(--text-figure) * ${isPhone ? 1.15 : 1.6})`,
                  lineHeight: 1.2,
                  textWrap: "balance",
                }}
              >
                {t.headline}
              </h2>
              <p
                style={{
                  ...quiet,
                  maxWidth: 440,
                  fontSize: "var(--text-lead)",
                  lineHeight: "var(--leading-title)",
                  textWrap: "var(--centered-wrap)",
                }}
              >
                {t.lead}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "var(--group-gap)",
                }}
              >
                <Button tone="primary" onClick={start}>
                  {t.start}
                </Button>
                <Button tone="ghost" onClick={() => goTo(how)}>
                  {t.seeHow}
                </Button>
              </div>
              <div
                style={{
                  width: "100%",
                  maxWidth: 600,
                  marginTop: "var(--space-8)",
                  textAlign: "start",
                }}
              >
                <Morning />
              </div>
            </section>
            <section ref={how} style={section}>
              <h3 style={heading}>{t.how}</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${isPhone ? 1 : 3}, minmax(0, 1fr))`,
                  gap: "var(--space-8)",
                }}
              >
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="evening" />
                  </CardMedia>
                  <CardTitle>{t.evening}</CardTitle>
                  <CardDescription>{t.eveningText}</CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="night" />
                  </CardMedia>
                  <CardTitle>{t.night}</CardTitle>
                  <CardDescription>{t.nightText}</CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="morning" />
                  </CardMedia>
                  <CardTitle>{t.morning}</CardTitle>
                  <CardDescription>{t.morningText}</CardDescription>
                </Card>
              </div>
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${isPhone ? 1 : 3}, minmax(0, 1fr))`,
                  gap: "var(--space-12) var(--space-8)",
                  margin: "var(--space-8) 0 0",
                  textAlign: "center",
                }}
              >
                <Fact figure={t.fact1("4")}>{t.fact1Text}</Fact>
                <Fact figure={t.fact2("31")}>{t.fact2Text}</Fact>
                <Fact figure={t.fact3("10")}>{t.fact3Text}</Fact>
              </dl>
            </section>
            <section ref={questions} style={section}>
              <h3 style={heading}>{t.questions}</h3>
              <Card
                style={{ width: "100%", maxWidth: 600, marginInline: "auto" }}
              >
                <Accordion variant="lines">
                  <AccordionItem value="unreadable">
                    <AccordionTrigger>{t.question1}</AccordionTrigger>
                    <AccordionPanel>{t.answer1}</AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="privacy">
                    <AccordionTrigger>{t.question2}</AccordionTrigger>
                    <AccordionPanel>{t.answer2}</AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="software">
                    <AccordionTrigger>{t.question3}</AccordionTrigger>
                    <AccordionPanel>{t.answer3}</AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="after">
                    <AccordionTrigger>{t.question4}</AccordionTrigger>
                    <AccordionPanel>{t.answer4}</AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Card>
            </section>
            <section ref={prices}>
              <Card
                tone="accent"
                outlined
                className="ui-gold-ground"
                style={{
                  alignItems: "center",
                  gap: "var(--space-8)",
                  paddingBlock: 48,
                  textAlign: "center",
                }}
              >
                <h3 style={{ ...heading, fontSize: "var(--text-page)" }}>
                  {t.lastCall}
                </h3>
                <div style={{ display: "grid", justifyItems: "center" }}>
                  <Price
                    size="large"
                    amount={9 * t.rate}
                    currency={t.currency}
                    per={t.perPerson}
                  />
                  <p style={{ ...quiet, textWrap: "var(--centered-wrap)" }}>
                    {t.trial}
                  </p>
                </div>
                <Button tone="surface" onClick={start}>
                  {t.start}
                </Button>
              </Card>
            </section>
          </main>
        </ScrollArea>
      </Page>
      <StartDialog open={isStarting} onOpenChange={setIsStarting} />
    </div>
  );
}

function SignUpOutcomes() {
  const t = useTexts(texts);
  const [outcome, setOutcome] = useState<Outcome>("sent");
  return (
    <div style={{ ...column, alignItems: "center", width: 420 }}>
      <SegmentedControl
        label={t.outcome}
        options={[
          { value: "sent", label: t.outcomeSent },
          { value: "known", label: t.outcomeKnown },
          { value: "failed", label: t.outcomeFailed },
        ]}
        value={outcome}
        onValueChange={setOutcome}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CardTitle>{t.startTitle}</CardTitle>
        <ContentTransition value={outcome}>
          <Answer outcome={outcome} email={t.emailHint} />
        </ContentTransition>
        <CardFooter>
          <Button
            tone="primary"
            onClick={() => setOutcome(outcome === "failed" ? "sent" : "known")}
          >
            {outcome === "failed" ? t.tryAgain : t.done}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function LandingPageDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.examplePage} flush of={LandingPage} />
      <Example title={t.exampleOutcomes} ground="desk" of={SignUpOutcomes} />
    </Examples>
  );
}
