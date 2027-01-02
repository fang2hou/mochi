var e={texts:{examplePage:`登陸頁`,exampleOutcomes:`註冊的幾種結果`,name:`Small Hours`,menu:`主導覽`,how:`運作方式`,prices:`價格`,questions:`常見問題`,headline:`收據今晚拍，明早整理好`,lead:`睡前拍張照就好。夜裡每張收據都會自動對上付款紀錄與所屬專案。`,start:`免費開始`,seeHow:`了解運作方式`,greeting:`早安`,overnight:`夜間已整理 46 張`,twoLeft:`2 項待確認`,oneLeft:`1 項待確認`,noneLeft:`整理完成`,taxi:`計程車，22:40`,whichProject:`歸入哪個專案？`,officeMove:`辦公室搬遷`,springFair:`春季展會`,dinner:`四人晚餐`,whoCame:`出席者是誰？`,clients:`客戶`,colleagues:`同事`,train:`前往展會的高鐵`,hotel:`飯店，2 晚`,paint:`油漆與刷具`,send:`傳送給會計`,sent:`已傳送給會計`,evening:`傍晚`,eveningText:`隨手拍下收據即可。有點皺摺也沒關係。`,night:`夜間`,nightText:`系統會逐張辨識內容，自動比對刷卡紀錄與行事曆。`,morning:`早晨`,morningText:`只剩兩三個問題待確認。喝杯咖啡的時間就能處理完。`,fact1:e=>`${e} 分鐘`,fact1Text:`每天整理所有報帳的時間`,fact2:e=>`${e}`,fact2Text:`支援幣別，按當日匯率換算`,fact3:e=>`${e} 年`,fact3Text:`所有照片妥善歸檔保存`,question1:`收據字跡看不清楚怎麼辦？`,answer1:`系統會在隔天早上請你確認，不會自行猜測。`,question2:`誰可以看到我的收據？`,answer2:`只有你與受邀成員。照片全程加密，絕不用於其他用途。`,question3:`能搭配現有的會計軟體使用嗎？`,answer3:`可以。收據能匯出成主流會計軟體通用的檔案，或直接寄信給會計師。`,question4:`試用期結束後會怎樣？`,answer4:`除非你主動選擇方案，否則不會自動扣款。先前新增的資料仍可全數下載。`,lastCall:`今晚就試試`,trial:`免費試用 14 天，免綁信用卡`,perPerson:`每人每月`,startTitle:`免費開始`,email:`工作信箱`,emailHint:`yuting@example.com`,emailWrong:`請輸入有效的信箱，例如 yuting@example.com`,sendLink:`傳送連結`,sentTitle:`請查看信箱`,sentText:e=>`寄送至 ${e} 的連結在 1 小時內有效。`,knownTitle:`你已經有帳號`,knownText:e=>`我們已改為寄送登入連結至 ${e}。`,failedTitle:`連結未能寄出`,failedText:`你輸入的信箱仍在，請再試一次。`,tryAgain:`重試`,done:`完成`,outcome:`結果`,outcomeSent:`已傳送`,outcomeKnown:`已註冊`,outcomeFailed:`失敗`,currency:`TWD`,rate:30},code:{"landing-page":`import {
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
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardDescription, CardMedia, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { DrawnCheck, FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";
import { Notice } from "./ui/notice";
import { Page } from "./ui/page";
import { Price } from "./ui/price";
import { ScrollArea } from "./ui/scroll-area";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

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
  return [
    {
      id: "taxi",
      icon: CarTaxiFront,
      name: "計程車，22:40",
      amount: 38,
      question: "歸入哪個專案？",
      choices: ["辦公室搬遷", "春季展會"],
    },
    {
      id: "dinner",
      icon: UtensilsCrossed,
      name: "四人晚餐",
      amount: 164,
      question: "出席者是誰？",
      choices: ["客戶", "同事"],
    },
    {
      id: "train",
      icon: TrainFront,
      name: "前往展會的高鐵",
      amount: 72,
      project: "春季展會",
    },
    {
      id: "hotel",
      icon: BedDouble,
      name: "飯店，2 晚",
      amount: 286,
      project: "春季展會",
    },
    {
      id: "paint",
      icon: Brush,
      name: "油漆與刷具",
      amount: 54,
      project: "辦公室搬遷",
    },
  ];
}

function Morning() {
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
          早安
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
            夜間已整理 46 張
          </span>
          <Badge tone={open === 0 ? "success" : "warning"}>
            {open === 0 ? "整理完成" : open === 1 ? "1 項待確認" : "2 項待確認"}
          </Badge>
        </div>
      </div>
      <List divided style={{ marginInline: "calc(var(--space-8) * -1)" }}>
        {receipts.map(({ id, icon, name, amount, project, ...ask }) => {
          const answer = project ?? answers[id];
          const sum = formatMoney(amount * 30, {
            currency: "TWD",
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
          {isSent ? "已傳送給會計" : "傳送給會計"}
        </FeedbackButton>
      </div>
    </Card>
  );
}

interface WindowProps {
  readonly time: "evening" | "night" | "morning";
}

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
  if (outcome === "failed")
    return (
      <Notice tone="danger" title="連結未能寄出">
        你輸入的信箱仍在，請再試一次。
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title="你已經有帳號">{\`我們已改為寄送登入連結至 \${email}。\`}</Notice>
  ) : (
    <Notice tone="success" title="請查看信箱">
      {\`寄送至 \${email} 的連結在 1 小時內有效。\`}
    </Notice>
  );
}

interface EmailFieldProps {
  readonly value: string;
  readonly isWrong: boolean;
  readonly onValueChange: (value: string) => void;
}

function EmailField({ value, isWrong, onValueChange }: EmailFieldProps) {
  return (
    <Field invalid={isWrong}>
      <FieldLabel>工作信箱</FieldLabel>
      <Input
        type="email"
        autoComplete="email"
        placeholder="yuting@example.com"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
      <FieldMessage
        error={
          isWrong ? "請輸入有效的信箱，例如 yuting@example.com" : undefined
        }
      />
    </Field>
  );
}

interface StartDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

function StartDialog({ open, onOpenChange }: StartDialogProps) {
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
            if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
              setIsWrong(true);
              return;
            }
            void run(async () => {
              setOutcome(await register(email));
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>免費開始</DialogTitle>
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
                傳送連結
              </FeedbackButton>
            ) : (
              <Button tone="primary" onClick={() => onOpenChange(false)}>
                完成
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function LandingPage() {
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
            Small Hours
          </strong>
          <NavigationMenu
            label="主導覽"
            align="end"
            style={{ textAlign: isPhone ? "end" : undefined }}
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(how)}
                >
                  運作方式
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(questions)}
                >
                  常見問題
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(prices)}
                >
                  價格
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
                  fontSize: \`calc(var(--text-figure) * \${isPhone ? 1.15 : 1.6})\`,
                  lineHeight: 1.2,
                  textWrap: "balance",
                }}
              >
                收據今晚拍，明早整理好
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
                睡前拍張照就好。夜裡每張收據都會自動對上付款紀錄與所屬專案。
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
                  免費開始
                </Button>
                <Button tone="ghost" onClick={() => goTo(how)}>
                  了解運作方式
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
              <h3 style={heading}>運作方式</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: \`repeat(\${isPhone ? 1 : 3}, minmax(0, 1fr))\`,
                  gap: "var(--space-8)",
                }}
              >
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="evening" />
                  </CardMedia>
                  <CardTitle>傍晚</CardTitle>
                  <CardDescription>
                    隨手拍下收據即可。有點皺摺也沒關係。
                  </CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="night" />
                  </CardMedia>
                  <CardTitle>夜間</CardTitle>
                  <CardDescription>
                    系統會逐張辨識內容，自動比對刷卡紀錄與行事曆。
                  </CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="morning" />
                  </CardMedia>
                  <CardTitle>早晨</CardTitle>
                  <CardDescription>
                    只剩兩三個問題待確認。喝杯咖啡的時間就能處理完。
                  </CardDescription>
                </Card>
              </div>
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: \`repeat(\${isPhone ? 1 : 3}, minmax(0, 1fr))\`,
                  gap: "var(--space-12) var(--space-8)",
                  margin: "var(--space-8) 0 0",
                  textAlign: "center",
                }}
              >
                <Fact figure="4 分鐘">每天整理所有報帳的時間</Fact>
                <Fact figure="31">支援幣別，按當日匯率換算</Fact>
                <Fact figure="10 年">所有照片妥善歸檔保存</Fact>
              </dl>
            </section>
            <section ref={questions} style={section}>
              <h3 style={heading}>常見問題</h3>
              <Card
                style={{ width: "100%", maxWidth: 600, marginInline: "auto" }}
              >
                <Accordion variant="lines">
                  <AccordionItem value="unreadable">
                    <AccordionTrigger>
                      收據字跡看不清楚怎麼辦？
                    </AccordionTrigger>
                    <AccordionPanel>
                      系統會在隔天早上請你確認，不會自行猜測。
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="privacy">
                    <AccordionTrigger>誰可以看到我的收據？</AccordionTrigger>
                    <AccordionPanel>
                      只有你與受邀成員。照片全程加密，絕不用於其他用途。
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="software">
                    <AccordionTrigger>
                      能搭配現有的會計軟體使用嗎？
                    </AccordionTrigger>
                    <AccordionPanel>
                      可以。收據能匯出成主流會計軟體通用的檔案，或直接寄信給會計師。
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="after">
                    <AccordionTrigger>試用期結束後會怎樣？</AccordionTrigger>
                    <AccordionPanel>
                      除非你主動選擇方案，否則不會自動扣款。先前新增的資料仍可全數下載。
                    </AccordionPanel>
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
                  今晚就試試
                </h3>
                <div style={{ display: "grid", justifyItems: "center" }}>
                  <Price
                    size="large"
                    amount={9 * 30}
                    currency="TWD"
                    per="每人每月"
                  />
                  <p style={{ ...quiet, textWrap: "var(--centered-wrap)" }}>
                    免費試用 14 天，免綁信用卡
                  </p>
                </div>
                <Button tone="surface" onClick={start}>
                  免費開始
                </Button>
              </Card>
            </section>
          </main>
        </ScrollArea>
      </Page>
      <StartDialog open={isStarting} onOpenChange={setIsStarting} />
    </div>
  );
}`,"sign-up-outcomes":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardFooter, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type Outcome = "sent" | "known" | "failed";

interface AnswerProps {
  readonly outcome: Outcome;
  readonly email: string;
}

function Answer({ outcome, email }: AnswerProps) {
  if (outcome === "failed")
    return (
      <Notice tone="danger" title="連結未能寄出">
        你輸入的信箱仍在，請再試一次。
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title="你已經有帳號">{\`我們已改為寄送登入連結至 \${email}。\`}</Notice>
  ) : (
    <Notice tone="success" title="請查看信箱">
      {\`寄送至 \${email} 的連結在 1 小時內有效。\`}
    </Notice>
  );
}

export function SignUpOutcomes() {
  const [outcome, setOutcome] = useState<Outcome>("sent");
  return (
    <div style={{ ...column, alignItems: "center", width: 420 }}>
      <SegmentedControl
        label="結果"
        options={[
          { value: "sent", label: "已傳送" },
          { value: "known", label: "已註冊" },
          { value: "failed", label: "失敗" },
        ]}
        value={outcome}
        onValueChange={setOutcome}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CardTitle>免費開始</CardTitle>
        <ContentTransition value={outcome}>
          <Answer outcome={outcome} email="yuting@example.com" />
        </ContentTransition>
        <CardFooter>
          <Button
            tone="primary"
            onClick={() => setOutcome(outcome === "failed" ? "sent" : "known")}
          >
            {outcome === "failed" ? "重試" : "完成"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}`}};export{e as default};