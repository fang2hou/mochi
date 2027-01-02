var e={texts:{examplePage:`랜딩 페이지`,exampleOutcomes:`가입 처리 결과`,name:`Small Hours`,menu:`메인 내비게이션`,how:`이용 방법`,prices:`요금`,questions:`자주 묻는 질문`,headline:`모든 영수증, 아침이면 정리 완료`,lead:`사진만 찍고 주무세요. 밤사이 모든 영수증이 결제 내역과 프로젝트에 맞춰 정리됩니다.`,start:`무료로 시작`,seeHow:`이용 방법 보기`,greeting:`좋은 아침입니다`,overnight:`밤사이 46건 정리 완료`,twoLeft:`확인 2건`,oneLeft:`확인 1건`,noneLeft:`정리 완료`,taxi:`택시, 오후 10:40`,whichProject:`어떤 프로젝트인가요?`,officeMove:`사무실 이전`,springFair:`봄 박람회`,dinner:`4인 저녁 식사`,whoCame:`누구와 함께했나요?`,clients:`거래처`,colleagues:`동료`,train:`박람회행 기차`,hotel:`호텔, 2박`,paint:`페인트와 붓`,send:`회계팀에 전달`,sent:`회계팀 전달 완료`,evening:`저녁에`,eveningText:`영수증이 나오는 대로 사진을 찍어 두세요. 구겨져 있어도 괜찮습니다.`,night:`밤사이에`,nightText:`내용을 읽어 카드 결제 내역 및 일정과 자동으로 대조합니다.`,morning:`아침에`,morningText:`확인이 필요한 두세 가지만 남습니다. 커피 한 잔 마시며 답하면 끝납니다.`,fact1:e=>`${e}분`,fact1Text:`하루 경비 처리에 드는 시간`,fact2:e=>`${e}`,fact2Text:`지원 통화, 당일 환율 적용`,fact3:e=>`${e}년`,fact3Text:`모든 영수증 사진 보관 기간`,question1:`영수증 글씨가 보이지 않으면 어떻게 되나요?`,answer1:`다음 날 아침에 확인을 요청합니다. 임의로 추측해서 처리하지 않습니다.`,question2:`제 영수증은 누가 볼 수 있나요?`,answer2:`본인과 초대한 멤버만 볼 수 있습니다. 사진은 암호화되며 다른 용도로는 절대 사용되지 않습니다.`,question3:`사용 중인 회계 프로그램과 연동되나요?`,answer3:`네. 주요 회계 프로그램에서 읽을 수 있는 파일로 내보내거나 세무 담당자에게 이메일로 바로 보낼 수 있습니다.`,question4:`무료 체험이 끝나면 어떻게 되나요?`,answer4:`요금제를 직접 선택하지 않으면 아무 비용도 청구되지 않습니다. 그동안 추가한 데이터는 언제든 내려받을 수 있습니다.`,lastCall:`오늘 밤부터 시작해 보세요`,trial:`14일 무료 체험, 카드 등록 불필요`,perPerson:`1인당 매월`,startTitle:`무료로 시작`,email:`업무용 이메일`,emailHint:`jiyeon@example.com`,emailWrong:`jiyeon@example.com 형식으로 입력해 주세요`,sendLink:`링크 보내기`,sentTitle:`이메일을 확인해 주세요`,sentText:e=>`${e} 주소로 보낸 링크는 1시간 동안 유효합니다.`,knownTitle:`이미 가입된 계정입니다`,knownText:e=>`대신 ${e} 주소로 로그인 링크를 보냈습니다.`,failedTitle:`링크를 보내지 못했습니다`,failedText:`입력한 주소는 그대로 남아 있습니다. 다시 시도해 주세요.`,tryAgain:`다시 시도`,done:`완료`,outcome:`결과`,outcomeSent:`전송됨`,outcomeKnown:`가입됨`,outcomeFailed:`실패`,currency:`KRW`,rate:1e3},code:{"landing-page":`import {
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
      name: "택시, 오후 10:40",
      amount: 38,
      question: "어떤 프로젝트인가요?",
      choices: ["사무실 이전", "봄 박람회"],
    },
    {
      id: "dinner",
      icon: UtensilsCrossed,
      name: "4인 저녁 식사",
      amount: 164,
      question: "누구와 함께했나요?",
      choices: ["거래처", "동료"],
    },
    {
      id: "train",
      icon: TrainFront,
      name: "박람회행 기차",
      amount: 72,
      project: "봄 박람회",
    },
    {
      id: "hotel",
      icon: BedDouble,
      name: "호텔, 2박",
      amount: 286,
      project: "봄 박람회",
    },
    {
      id: "paint",
      icon: Brush,
      name: "페인트와 붓",
      amount: 54,
      project: "사무실 이전",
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
          좋은 아침입니다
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
            밤사이 46건 정리 완료
          </span>
          <Badge tone={open === 0 ? "success" : "warning"}>
            {open === 0 ? "정리 완료" : open === 1 ? "확인 1건" : "확인 2건"}
          </Badge>
        </div>
      </div>
      <List divided style={{ marginInline: "calc(var(--space-8) * -1)" }}>
        {receipts.map(({ id, icon, name, amount, project, ...ask }) => {
          const answer = project ?? answers[id];
          const sum = formatMoney(amount * 1000, {
            currency: "KRW",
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
          {isSent ? "회계팀 전달 완료" : "회계팀에 전달"}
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
      <Notice tone="danger" title="링크를 보내지 못했습니다">
        입력한 주소는 그대로 남아 있습니다. 다시 시도해 주세요.
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title="이미 가입된 계정입니다">{\`대신 \${email} 주소로 로그인 링크를 보냈습니다.\`}</Notice>
  ) : (
    <Notice tone="success" title="이메일을 확인해 주세요">
      {\`\${email} 주소로 보낸 링크는 1시간 동안 유효합니다.\`}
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
      <FieldLabel>업무용 이메일</FieldLabel>
      <Input
        type="email"
        autoComplete="email"
        placeholder="jiyeon@example.com"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
      <FieldMessage
        error={
          isWrong ? "jiyeon@example.com 형식으로 입력해 주세요" : undefined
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
            <DialogTitle>무료로 시작</DialogTitle>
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
                링크 보내기
              </FeedbackButton>
            ) : (
              <Button tone="primary" onClick={() => onOpenChange(false)}>
                완료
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
            label="메인 내비게이션"
            align="end"
            style={{ textAlign: isPhone ? "end" : undefined }}
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(how)}
                >
                  이용 방법
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(questions)}
                >
                  자주 묻는 질문
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(prices)}
                >
                  요금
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
                모든 영수증, 아침이면 정리 완료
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
                사진만 찍고 주무세요. 밤사이 모든 영수증이 결제 내역과
                프로젝트에 맞춰 정리됩니다.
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
                  무료로 시작
                </Button>
                <Button tone="ghost" onClick={() => goTo(how)}>
                  이용 방법 보기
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
              <h3 style={heading}>이용 방법</h3>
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
                  <CardTitle>저녁에</CardTitle>
                  <CardDescription>
                    영수증이 나오는 대로 사진을 찍어 두세요. 구겨져 있어도
                    괜찮습니다.
                  </CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="night" />
                  </CardMedia>
                  <CardTitle>밤사이에</CardTitle>
                  <CardDescription>
                    내용을 읽어 카드 결제 내역 및 일정과 자동으로 대조합니다.
                  </CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="morning" />
                  </CardMedia>
                  <CardTitle>아침에</CardTitle>
                  <CardDescription>
                    확인이 필요한 두세 가지만 남습니다. 커피 한 잔 마시며 답하면
                    끝납니다.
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
                <Fact figure="4분">하루 경비 처리에 드는 시간</Fact>
                <Fact figure="31">지원 통화, 당일 환율 적용</Fact>
                <Fact figure="10년">모든 영수증 사진 보관 기간</Fact>
              </dl>
            </section>
            <section ref={questions} style={section}>
              <h3 style={heading}>자주 묻는 질문</h3>
              <Card
                style={{ width: "100%", maxWidth: 600, marginInline: "auto" }}
              >
                <Accordion variant="lines">
                  <AccordionItem value="unreadable">
                    <AccordionTrigger>
                      영수증 글씨가 보이지 않으면 어떻게 되나요?
                    </AccordionTrigger>
                    <AccordionPanel>
                      다음 날 아침에 확인을 요청합니다. 임의로 추측해서 처리하지
                      않습니다.
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="privacy">
                    <AccordionTrigger>
                      제 영수증은 누가 볼 수 있나요?
                    </AccordionTrigger>
                    <AccordionPanel>
                      본인과 초대한 멤버만 볼 수 있습니다. 사진은 암호화되며
                      다른 용도로는 절대 사용되지 않습니다.
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="software">
                    <AccordionTrigger>
                      사용 중인 회계 프로그램과 연동되나요?
                    </AccordionTrigger>
                    <AccordionPanel>
                      네. 주요 회계 프로그램에서 읽을 수 있는 파일로 내보내거나
                      세무 담당자에게 이메일로 바로 보낼 수 있습니다.
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="after">
                    <AccordionTrigger>
                      무료 체험이 끝나면 어떻게 되나요?
                    </AccordionTrigger>
                    <AccordionPanel>
                      요금제를 직접 선택하지 않으면 아무 비용도 청구되지
                      않습니다. 그동안 추가한 데이터는 언제든 내려받을 수
                      있습니다.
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
                  오늘 밤부터 시작해 보세요
                </h3>
                <div style={{ display: "grid", justifyItems: "center" }}>
                  <Price
                    size="large"
                    amount={9 * 1000}
                    currency="KRW"
                    per="1인당 매월"
                  />
                  <p style={{ ...quiet, textWrap: "var(--centered-wrap)" }}>
                    14일 무료 체험, 카드 등록 불필요
                  </p>
                </div>
                <Button tone="surface" onClick={start}>
                  무료로 시작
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
      <Notice tone="danger" title="링크를 보내지 못했습니다">
        입력한 주소는 그대로 남아 있습니다. 다시 시도해 주세요.
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title="이미 가입된 계정입니다">{\`대신 \${email} 주소로 로그인 링크를 보냈습니다.\`}</Notice>
  ) : (
    <Notice tone="success" title="이메일을 확인해 주세요">
      {\`\${email} 주소로 보낸 링크는 1시간 동안 유효합니다.\`}
    </Notice>
  );
}

export function SignUpOutcomes() {
  const [outcome, setOutcome] = useState<Outcome>("sent");
  return (
    <div style={{ ...column, alignItems: "center", width: 420 }}>
      <SegmentedControl
        label="결과"
        options={[
          { value: "sent", label: "전송됨" },
          { value: "known", label: "가입됨" },
          { value: "failed", label: "실패" },
        ]}
        value={outcome}
        onValueChange={setOutcome}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CardTitle>무료로 시작</CardTitle>
        <ContentTransition value={outcome}>
          <Answer outcome={outcome} email="jiyeon@example.com" />
        </ContentTransition>
        <CardFooter>
          <Button
            tone="primary"
            onClick={() => setOutcome(outcome === "failed" ? "sent" : "known")}
          >
            {outcome === "failed" ? "다시 시도" : "완료"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}`}};export{e as default};