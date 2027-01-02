import {
  Blocks,
  CalendarDays,
  FileChartColumn,
  FolderOpen,
  Mail,
  NotebookPen,
  Plus,
  RotateCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  AgentStepList,
  type AgentStepState,
} from "../../registry/ui/agent-steps";
import { Approval, type Decision } from "../../registry/ui/approval";
import { Button, IconButton } from "../../registry/ui/button";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuSeparator,
  MenuTrigger,
} from "../../registry/ui/menu";
import { Message, MessageContent } from "../../registry/ui/message";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "チャット内の接続",
    zh: "对话中连接",
    en: "Connections in chat",
  },
  group: "screens",
  topic: "connecting",
};

export const texts = defineTexts({
  ja: {
    exampleWorking: "作業の途中で接続する",
    exampleChoice: "この会話だけで使う機能",
    chatTitle: "佐藤さんとの打ち合わせ",
    again: "最初から",
    write: "メッセージを入力",
    question: "今週、佐藤さんと1時間話せる時間を探して、会議室を予約して。",
    needs: "お二人の空き時間を確認するため、カレンダーへの接続が必要です。",
    reads: "閲覧できる内容",
    readsValue: "予定、参加者、会議室",
    changes: "変更できる内容",
    changesValue: "確認のうえで予定を作成",
    duration: "有効期間",
    durationValue: "接続を解除するまで",
    connect: "接続",
    notNow: "今はしない",
    agreed: "同意しました",
    declined: "未接続",
    without:
      "承知しました。ご都合のよい候補日時を2〜3つ教えていただければ、佐藤さんへの連絡文を作成します。",
    waiting: "ログインを待っています",
    cancel: "キャンセル",
    cancelled: "ログインがキャンセルされました",
    tryAgain: "再試行",
    connectedAs: (account: string) => `${account}でカレンダーに接続しました`,
    stepDays: "二人の予定を照合",
    stepRoom: "空いている会議室を検索",
    answer:
      "木曜日の14:00〜15:00ならお二人とも空いており、けやき会議室も使えます。招待を送りますか？",
    choose: "サービスとスキル",
    chooseCount: (count: string) => `サービスとスキル、${count}件が有効`,
    services: "サービス",
    skills: "スキル",
    calendar: "カレンダー",
    mail: "メール",
    drive: "クラウドドライブ",
    report: "週次レポート",
    minutes: "議事録作成",
    connectMore: "サービスを接続",
  },
  zh: {
    exampleWorking: "在任务进行中连接",
    exampleChoice: "仅限当前对话",
    chatTitle: "与陈明的会议",
    again: "重新开始",
    write: "输入消息",
    question: "帮我找本周和陈明都有空的一小时，并预订一间会议室。",
    needs: "为了查看你们双方的空闲时间，我需要连接你的日历。",
    reads: "可查看",
    readsValue: "日程、参与者和会议室",
    changes: "可更改",
    changesValue: "征得你同意后创建日程",
    duration: "有效期",
    durationValue: "直到你断开连接",
    connect: "连接",
    notNow: "暂不连接",
    agreed: "已同意",
    declined: "未连接",
    without: "没关系。请告诉我两三个你方便的时间段，我来给陈明发消息。",
    waiting: "正在等待你完成登录",
    cancel: "取消",
    cancelled: "登录已取消",
    tryAgain: "重试",
    connectedAs: (account: string) => `已使用 ${account} 连接日历`,
    stepDays: "比对双方日程",
    stepRoom: "查找空闲会议室",
    answer: "周四14:00至15:00你们都有空，梧桐会议室也空着。要我发送邀请吗？",
    choose: "服务与技能",
    chooseCount: (count: string) => `服务与技能，已启用${count}项`,
    services: "服务",
    skills: "技能",
    calendar: "日历",
    mail: "邮件",
    drive: "云盘",
    report: "周报",
    minutes: "会议纪要",
    connectMore: "连接新服务",
  },
  en: {
    exampleWorking: "Connecting mid-task",
    exampleChoice: "For a single conversation",
    chatTitle: "Meeting with Owen",
    again: "Start over",
    write: "Write a message",
    question: "Find an hour with Owen this week and book a room.",
    needs: "To check when you’re both free, I need access to your calendar.",
    reads: "Can see",
    readsValue: "Events, guests, and rooms",
    changes: "Can change",
    changesValue: "Create events after asking you",
    duration: "Applies",
    durationValue: "Until you disconnect it",
    connect: "Connect",
    notNow: "Not now",
    agreed: "Approved",
    declined: "Not connected",
    without:
      "Sure. Tell me two or three times that work for you, and I’ll write to Owen.",
    waiting: "Waiting for you to sign in",
    cancel: "Cancel",
    cancelled: "Sign-in canceled",
    tryAgain: "Try again",
    connectedAs: (account: string) => `Calendar connected as ${account}`,
    stepDays: "Compare both calendars",
    stepRoom: "Find an open room",
    answer:
      "Thursday from 2:00 to 3:00 PM works for both of you, and the Oak room is open. Want me to send the invite?",
    choose: "Services and skills",
    chooseCount: (count: string) => `Services and skills, ${count} active`,
    services: "Services",
    skills: "Skills",
    calendar: "Calendar",
    mail: "Mail",
    drive: "Cloud drive",
    report: "Weekly report",
    minutes: "Meeting minutes",
    connectMore: "Connect a service",
  },
});

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

// How long each stage lasts that ends by itself. The sign-in stands in for the window of the service.
const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

function ConnectWhileWorking() {
  const t = useTexts(texts);
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title={t.chatTitle} />
        <PageHeaderActions>
          <IconButton
            label={t.again}
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={<Composer onSend={() => undefined} placeholder={t.write} />}
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>{t.question}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request={t.needs}
            facts={[
              [t.reads, t.readsValue],
              [t.changes, t.changesValue],
              [t.duration, t.durationValue],
            ]}
            hideReply
            allowLabel={t.connect}
            refuseLabel={t.notNow}
            allowedText={t.agreed}
            refusedText={t.declined}
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>{t.without}</MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">
                {t.connectedAs("maya@example.com")}
              </Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    {t.tryAgain}
                  </Button>
                }
              >
                {t.cancelled}
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    {t.cancel}
                  </Button>
                }
              >
                {t.waiting}
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: t.stepDays },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: t.stepRoom,
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>{t.answer}</MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}

function ForThisConversation() {
  const t = useTexts(texts);
  const [calendar, setCalendar] = useState(true);
  const [mail, setMail] = useState(false);
  const [drive, setDrive] = useState(true);
  const [report, setReport] = useState(true);
  const [minutes, setMinutes] = useState(false);
  const count = [calendar, mail, drive, report, minutes].filter(Boolean).length;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        height: 440,
      }}
    >
      <Composer
        onSend={() => undefined}
        placeholder={t.write}
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={t.chooseCount(String(count))}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label={t.choose}>
              <MenuGroup>
                <MenuGroupLabel>{t.services}</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  {t.calendar}
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  {t.mail}
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  {t.drive}
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>{t.skills}</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  {t.report}
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  {t.minutes}
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                {t.connectMore}
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}

export default function ConnectionsInChatDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleWorking} flush of={ConnectWhileWorking} />
      <Example title={t.exampleChoice} of={ForThisConversation} />
    </Examples>
  );
}
