import {
  Building2,
  CalendarDays,
  Camera,
  FolderPlus,
  KeyRound,
  type LucideIcon,
  PartyPopper,
  UsersRound,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { CodeInput } from "../../registry/ui/code-input";
import { ContentTransition } from "../../registry/ui/content-transition";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { Notice } from "../../registry/ui/notice";
import {
  CenteredPage,
  Page,
  PageBody,
  PageColumn,
} from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { Progress } from "../../registry/ui/progress";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import { StateSign } from "../../registry/ui/state-sign";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ログイン", zh: "登录", en: "Sign-in" },
  group: "screens",
  topic: "account",
};

export const texts = defineTexts({
  ja: {
    exampleSignIn: "コードでログイン",
    exampleSteps: "最初のステップ",
    exampleStates: "コードが使えないとき",
    title: "ログイン",
    mail: "メールアドレス",
    mailWrong: "yui.morimoto@example.com の形式で入力してください",
    next: "続ける",
    or: "または",
    passkey: "パスキーでログイン",
    company: "会社のアカウントでログイン",
    checkMail: "メールを確認してください",
    sentTo: (address: string) => `${address} に確認コードを送信しました。`,
    otherAddress: "メールアドレスを変更",
    code: "確認コード",
    signIn: "ログイン",
    sendAgain: "新しいコードを送信",
    sendAgainIn: (seconds: number) => `${seconds}秒後に再送できます`,
    wrong: "コードが正しくありません。最新のメールを確認してください。",
    expired: "このコードは有効期限が切れています。",
    lockedTitle: "試行回数の上限に達しました",
    lockedText: "10:45以降にもう一度入力できます。",
    offlineTitle: "インターネット未接続",
    offlineText: "確認コードはまだ有効です。",
    tryAgain: "再試行",
    state: "状態",
    stateWrong: "誤り",
    stateExpired: "期限切れ",
    stateLocked: "ロック",
    stateOffline: "未接続",
    welcome: "ようこそ、森本さん",
    later: "あとで",
    progress: (done: number, total: number) => `${total}件中${done}件完了`,
    photo: "プロフィール画像を追加",
    photoWhy: "メンバーがあなたを見つけやすくなります",
    photoDo: "追加",
    invite: "チームを招待",
    inviteWhy: "取り組んでいる仕事を共有できます",
    inviteDo: "招待",
    calendar: "カレンダーを連携",
    calendarWhy: "タスクと並べて予定を確認できます",
    calendarDo: "連携",
    project: "最初のプロジェクトを作成",
    projectWhy: "白紙またはテンプレートから始められます",
    projectDo: "作成",
    finished: "完了",
    allDone: "準備が整いました",
    openApp: "アプリを開く",
    startOver: "最初からやり直す",
    myMail: "yui.morimoto@example.com",
  },
  zh: {
    exampleSignIn: "验证码登录",
    exampleSteps: "入门步骤",
    exampleStates: "验证码无法使用时",
    title: "登录",
    mail: "邮箱地址",
    mailWrong: "请输入类似 zhixia@example.com 的邮箱地址",
    next: "继续",
    or: "或",
    passkey: "使用通行密钥",
    company: "使用企业单点登录",
    checkMail: "查收邮件",
    sentTo: (address: string) => `我们已向 ${address} 发送验证码。`,
    otherAddress: "更换邮箱",
    code: "验证码",
    signIn: "登录",
    sendAgain: "重新发送验证码",
    sendAgainIn: (seconds: number) => `${seconds} 秒后可重发`,
    wrong: "验证码不正确，请查看最新一封邮件。",
    expired: "此验证码已过期。",
    lockedTitle: "尝试次数过多",
    lockedText: "你可以在上午 10:45 后重新输入验证码。",
    offlineTitle: "无网络连接",
    offlineText: "你的验证码仍然有效。",
    tryAgain: "重试",
    state: "状态",
    stateWrong: "错误",
    stateExpired: "已过期",
    stateLocked: "已锁定",
    stateOffline: "无网络",
    welcome: "欢迎，知夏",
    later: "稍后再说",
    progress: (done: number, total: number) =>
      `已完成 ${done} 项，共 ${total} 项`,
    photo: "添加头像",
    photoWhy: "方便团队成员认出你",
    photoDo: "添加",
    invite: "邀请团队成员",
    inviteWhy: "共享你们正在推进的工作",
    inviteDo: "邀请",
    calendar: "连接日历",
    calendarWhy: "在任务旁查看会议日程",
    calendarDo: "连接",
    project: "创建第一个项目",
    projectWhy: "从空白或模板开始",
    projectDo: "创建",
    finished: "已完成",
    allDone: "一切准备就绪",
    openApp: "打开应用",
    startOver: "重新开始",
    myMail: "zhixia@example.com",
  },
  en: {
    exampleSignIn: "Sign in with a code",
    exampleSteps: "First steps",
    exampleStates: "When the code doesn’t work",
    title: "Sign in",
    mail: "Email address",
    mailWrong: "Enter an address like maya@example.com",
    next: "Continue",
    or: "or",
    passkey: "Use a passkey",
    company: "Use company sign-in",
    checkMail: "Check your email",
    sentTo: (address: string) => `We sent a code to ${address}.`,
    otherAddress: "Change address",
    code: "Code",
    signIn: "Sign in",
    sendAgain: "Send a new code",
    sendAgainIn: (seconds: number) => `New code in ${seconds} s`,
    wrong: "That code isn’t right. Check the latest email.",
    expired: "This code has expired.",
    lockedTitle: "Too many tries",
    lockedText: "You can enter a code again at 10:45 AM.",
    offlineTitle: "No connection",
    offlineText: "Your code is still valid.",
    tryAgain: "Try again",
    state: "State",
    stateWrong: "Wrong",
    stateExpired: "Expired",
    stateLocked: "Locked",
    stateOffline: "Offline",
    welcome: "Welcome, Maya",
    later: "Do this later",
    progress: (done: number, total: number) => `${done} of ${total} done`,
    photo: "Add a photo",
    photoWhy: "So people recognize you",
    photoDo: "Add",
    invite: "Invite your team",
    inviteWhy: "Share what you’re working on",
    inviteDo: "Invite",
    calendar: "Connect your calendar",
    calendarWhy: "See meetings next to your tasks",
    calendarDo: "Connect",
    project: "Create your first project",
    projectWhy: "Start empty or from a template",
    projectDo: "Create",
    finished: "Done",
    allDone: "You’re all set",
    openApp: "Open the app",
    startOver: "Start over",
    myMail: "maya@example.com",
  },
});

// Stands in for the server.
const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-6)",
} as const;

interface AddressStepProps {
  readonly start: string;
  readonly onSent: (address: string) => void;
  readonly onSignedIn: () => void;
}

function AddressStep({ start, onSent, onSignedIn }: AddressStepProps) {
  const t = useTexts(texts);
  const [address, setAddress] = useState(start);
  const [isWrong, setWrong] = useState(false);
  const sending = useFeedback();
  const passkey = useFeedback();
  const company = useFeedback();
  return (
    <div style={{ ...column, gap: "var(--space-8)" }}>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
      </CardHeader>
      <form
        noValidate
        style={{ ...column, gap: "var(--space-2)" }}
        onSubmit={(event) => {
          event.preventDefault();
          if (!/^\S+@\S+\.\S+$/.test(address.trim())) {
            setWrong(true);
            return;
          }
          void sending.run(async () => {
            await answer(900);
            onSent(address.trim());
          });
        }}
      >
        <Field invalid={isWrong}>
          <FieldLabel>{t.mail}</FieldLabel>
          <Input
            size="large"
            type="email"
            autoComplete="email webauthn"
            placeholder={t.myMail}
            value={address}
            onValueChange={(next) => {
              setAddress(next);
              setWrong(false);
            }}
          />
          <FieldMessage error={isWrong ? t.mailWrong : undefined} />
        </Field>
        <FeedbackButton type="submit" tone="primary" feedback={sending.state}>
          {t.next}
        </FeedbackButton>
      </form>
      <Separator>{t.or}</Separator>
      <div style={{ ...column, gap: "var(--space-4)" }}>
        <FeedbackButton
          tone="secondary"
          leading={<Icon icon={KeyRound} />}
          feedback={passkey.state}
          onClick={() =>
            void passkey.run(async () => {
              await answer(1200);
              onSignedIn();
            })
          }
        >
          {t.passkey}
        </FeedbackButton>
        <FeedbackButton
          tone="secondary"
          leading={<Icon icon={Building2} />}
          feedback={company.state}
          onClick={() =>
            void company.run(async () => {
              await answer(1200);
              onSignedIn();
            })
          }
        >
          {t.company}
        </FeedbackButton>
      </div>
    </div>
  );
}

type Problem = "wrong" | "expired" | "locked" | "offline";

interface CodeStepProps {
  readonly address: string;
  readonly problem?: Problem;
  readonly start?: string;
  readonly onBack: () => void;
  readonly onSignedIn: () => void;
}

function CodeStep({
  address,
  problem: startProblem,
  start = "",
  onBack,
  onSignedIn,
}: CodeStepProps) {
  const t = useTexts(texts);
  const [code, setCode] = useState(start);
  const [problem, setProblem] = useState(startProblem);
  const [seconds, setSeconds] = useState(startProblem === undefined ? 30 : 0);
  const { state, run } = useFeedback();
  useEffect(() => {
    if (seconds === 0) return undefined;
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  const check = (entered: string) =>
    void run(async () => {
      setProblem(undefined);
      await answer(900);
      if (entered === "000000") {
        setProblem("wrong");
        return false;
      }
      window.setTimeout(onSignedIn, 900);
      return true;
    });
  const sendAgain = () =>
    void run(async () => {
      await answer(700);
      setCode("");
      setProblem(undefined);
      setSeconds(30);
      return false;
    });
  const isLocked = problem === "locked";
  return (
    <div style={{ ...column, gap: "var(--space-8)" }}>
      <CardHeader>
        <CardTitle>{t.checkMail}</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          {t.sentTo(address)}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title={t.lockedTitle}>
          {t.lockedText}
        </Notice>
      ) : (
        <Field invalid={problem === "wrong" || problem === "expired"}>
          <CodeInput
            autoFocus={startProblem === undefined}
            label={t.code}
            value={code}
            onValueChange={(next) => {
              setCode(next);
              setProblem(undefined);
            }}
            onValueComplete={check}
            invalid={problem === "wrong" || problem === "expired"}
            feedback={state}
          />
          <FieldMessage
            error={
              problem === "wrong"
                ? t.wrong
                : problem === "expired"
                  ? t.expired
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title={t.offlineTitle}>
          {t.offlineText}
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            {t.passkey}
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton tone="primary" feedback={state} onClick={sendAgain}>
            {t.sendAgain}
          </FeedbackButton>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
            onClick={() => check(code)}
          >
            {problem === "offline" ? t.tryAgain : t.signIn}
          </FeedbackButton>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 156px), 1fr))",
            gap: "var(--space-4)",
          }}
        >
          <Button tone="ghost" onClick={onBack}>
            {t.otherAddress}
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0 ? t.sendAgainIn(seconds) : t.sendAgain}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

interface StepRowProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly why: string;
  readonly action: string;
  readonly isNext: boolean;
  readonly isDone: boolean;
  readonly onDone: () => void;
}

function StepRow({
  icon,
  title,
  why,
  action,
  isNext,
  isDone,
  onDone,
}: StepRowProps) {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        minHeight: 44,
      }}
    >
      <Icon icon={icon} sign />
      <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: "block" }}>{title}</strong>
        <span
          style={{
            display: "block",
            color: "var(--color-text-2)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {why}
        </span>
      </span>
      {isDone ? (
        <span role="img" aria-label={t.finished} style={{ display: "flex" }}>
          <StateSign tone="success" size={20} />
        </span>
      ) : (
        <FeedbackButton
          size="small"
          tone={isNext ? "primary" : "secondary"}
          feedback={state}
          style={{ minWidth: 92 }}
          onClick={() =>
            void run(async () => {
              await answer(1000);
              window.setTimeout(onDone, 700);
              return true;
            })
          }
        >
          {action}
        </FeedbackButton>
      )}
    </li>
  );
}

interface ChecklistProps {
  readonly start: readonly string[];
}

function Checklist({ start }: ChecklistProps) {
  const t = useTexts(texts);
  const [done, setDone] = useState(start);
  const [isLeft, setLeft] = useState(false);
  const opening = useFeedback();
  const steps = [
    {
      id: "photo",
      icon: Camera,
      title: t.photo,
      why: t.photoWhy,
      action: t.photoDo,
    },
    {
      id: "invite",
      icon: UsersRound,
      title: t.invite,
      why: t.inviteWhy,
      action: t.inviteDo,
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: t.calendar,
      why: t.calendarWhy,
      action: t.calendarDo,
    },
    {
      id: "project",
      icon: FolderPlus,
      title: t.project,
      why: t.projectWhy,
      action: t.projectDo,
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title={t.welcome} />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              {t.later}
            </Button>
          )}
        </PageHeaderActions>
      </PageHeader>
      <PageBody columns="minmax(0, 560px)" style={{ justifyContent: "center" }}>
        <ScrollArea>
          <PageColumn>
            <Card>
              <ContentTransition value={isOver}>
                {isOver ? (
                  <EmptyState
                    icon={PartyPopper}
                    title={next === undefined ? t.allDone : t.welcome}
                    actions={
                      <>
                        <Button
                          tone="ghost"
                          onClick={() => {
                            setLeft(false);
                            setDone(start);
                          }}
                        >
                          {t.startOver}
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          {t.openApp}
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {t.progress(done.length, steps.length)}
                      </span>
                      <Progress
                        label={t.progress(done.length, steps.length)}
                        value={done.length}
                        max={steps.length}
                      />
                    </div>
                    <ul
                      style={{
                        ...column,
                        gap: "var(--space-8)",
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                      }}
                    >
                      {steps.map(({ id, ...step }) => (
                        <StepRow
                          key={id}
                          {...step}
                          isNext={id === next?.id}
                          isDone={done.includes(id)}
                          onDone={() => setDone((now) => [...now, id])}
                        />
                      ))}
                    </ul>
                  </div>
                )}
              </ContentTransition>
            </Card>
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

const screen = { display: "grid", width: "100%", height: 600 } as const;
const narrow = { width: "min(100%, 400px)" } as const;

function AlmostAlone({ children }: { readonly children: ReactNode }) {
  return (
    <CenteredPage>
      <Card size="large" style={narrow}>
        {children}
      </Card>
    </CenteredPage>
  );
}

function SignInWithCode() {
  const [stage, setStage] = useState("address");
  const [address, setAddress] = useState("");
  return (
    <div style={screen}>
      {stage === "in" ? (
        <Checklist start={[]} />
      ) : (
        <AlmostAlone>
          <ContentTransition value={stage}>
            {stage === "address" ? (
              <AddressStep
                start={address}
                onSent={(next) => {
                  setAddress(next);
                  setStage("code");
                }}
                onSignedIn={() => setStage("in")}
              />
            ) : (
              <CodeStep
                address={address}
                onBack={() => setStage("address")}
                onSignedIn={() => setStage("in")}
              />
            )}
          </ContentTransition>
        </AlmostAlone>
      )}
    </div>
  );
}

function FirstSteps() {
  return (
    <div style={{ ...screen, height: 620 }}>
      <Checklist start={["photo"]} />
    </div>
  );
}

function CodeProblems() {
  const t = useTexts(texts);
  const [problem, setProblem] = useState<Problem>("wrong");
  const [turn, setTurn] = useState(0);
  const again = () => setTurn(turn + 1);
  return (
    <div style={{ ...column, alignItems: "center", width: 400 }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "wrong", label: t.stateWrong },
          { value: "expired", label: t.stateExpired },
          { value: "locked", label: t.stateLocked },
          { value: "offline", label: t.stateOffline },
        ]}
        value={problem}
        onValueChange={setProblem}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CodeStep
          key={`${problem} ${turn}`}
          address={t.myMail}
          problem={problem}
          start={problem === "locked" ? "" : "482915"}
          onBack={again}
          onSignedIn={again}
        />
      </Card>
    </div>
  );
}

export default function SignInDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleSignIn} flush of={SignInWithCode} />
      <Example title={t.exampleSteps} flush of={FirstSteps} />
      <Example title={t.exampleStates} ground="desk" of={CodeProblems} />
    </Examples>
  );
}
