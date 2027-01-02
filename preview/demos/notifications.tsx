import {
  ArrowLeft,
  Bell,
  CheckCheck,
  CircleCheckBig,
  ReceiptText,
  Undo2,
} from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useId,
  useState,
} from "react";
import { Avatar, type AvatarFace } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner, Notice } from "../../registry/ui/notice";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { DescriptionList } from "../../registry/ui/metadata";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Switch } from "../../registry/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import { Textarea } from "../../registry/ui/textarea";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { formatClock } from "../../registry/ui/time-format";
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
  title: { ja: "通知", zh: "通知", en: "Notifications" },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    justNow: "たった今",
    exampleInbox: "受信箱",
    exampleBell: "ヘッダーのベル",
    exampleSettings: "受け取り方の設定",
    exampleStates: "読み込み中・空・エラー",
    title: "通知",
    newCount: (count: number) => `未読${count}件`,
    markAll: "すべて既読にする",
    show: "表示",
    all: "すべて",
    unread: "未読",
    caughtUp: "未読の通知はありません",
    backToList: "通知",
    bell: "通知",
    me: "佐伯 結衣",
    maya: "藤原 葵",
    theo: "高橋 颯太",
    priya: "村上 凛",
    samuel: "岡田 誠一",
    nora: "松井 菜々子",
    budget: "2027年度予算案",
    budgetLine: "「2027年度予算案」にコメント",
    budgetVerb: "がコメントしました",
    budgetText: "出張費を3月に移せませんか？今年は展示会が2週間遅いので。",
    leave: "休暇申請",
    leaveLine: "2月の休暇を申請",
    leaveVerb: "が5日間の休暇を申請しました",
    leaveText:
      "子どもの連休に合わせてスキーに行ってきます。不在中は村上さんが引き継いでくれます。",
    when: "期間",
    leaveWhen: "2月15日（月）〜2月19日（金）",
    left: "残日数",
    leaveLeft: "残り9日（年20日）",
    approve: "承認",
    decline: "却下",
    approved: "承認しました。高橋さんに通知済みです。",
    declined: "却下しました。高橋さんに通知済みです。",
    move: "オフィス移転",
    moveLine: "「オフィス移転」でメンション",
    moveVerb: "があなたをメンションしました",
    moveText:
      "佐伯さん、新しいビルのオーナーとお知り合いですよね。鍵の引き渡し日を聞いてもらえますか？",
    review: "今年の振り返り",
    reviewLine: "「今年の振り返り」への招待",
    reviewVerb: "があなたを招待しました",
    reviewText:
      "30分だけ、スライドは不要です。今年一番手応えのあったことを一つ持ち寄ってください。",
    reviewWhen: "12月18日（木）16:00〜16:30",
    where: "場所",
    reviewWhere: "会議室B（欅）",
    accept: "参加",
    accepted: "参加で回答しました。カレンダーに追加済みです。",
    refused: "辞退しました。岡田さんに通知済みです。",
    plan: "3階フロア座席表（来客用デスクおよびインターン席を含む最新版）",
    planLine:
      "「3階フロア座席表（来客用デスクおよびインターン席を含む最新版）」を共有",
    planVerb: "がこのファイルを共有しました",
    planText: "たたき台です。窓際の席はまだ空いています。",
    claim: "旅費精算",
    claimLine: "精算金の振込が完了しました",
    claimText: "2営業日以内に登録口座へ振り込まれます。",
    amount: "金額",
    claimAmount: "¥36,800",
    trip: "出張先",
    claimTrip: "大阪（11月）",
    undo: "元に戻す",
    reply: "返信を入力",
    send: "送信",
    today: "今日",
    yesterday: "昨日",
    earlier: "それ以前",
    monday: "月曜",
    settings: "通知の受け取り方",
    matter: "種類",
    inApp: "アプリ",
    byMail: "メール",
    onPhone: "モバイル",
    setMentions: "メンションと返信",
    setComments: "自分のファイルへのコメント",
    setRequests: "承認リクエスト",
    setInvites: "招待",
    setWeekly: "週次まとめ",
    setSignIn: "新しい端末からのログイン",
    switchName: (matter: string, place: string) => `${matter}（${place}）`,
    quiet: "業務時間外はおやすみモード",
    quietText: "18:00から翌9:00までモバイル通知を停止します",
    state: "状態",
    stateLoading: "読み込み中",
    stateEmpty: "空",
    stateFailed: "エラー",
    nothingYet: "通知はまだありません",
    nothingYetText: "メンションや承認の依頼が届くと、ここに表示されます。",
    failed: "通知を読み込めませんでした",
    failedText: "通信環境を確認して、もう一度お試しください。",
    tryAgain: "再試行",
  },
  zh: {
    justNow: "刚刚",
    exampleInbox: "收件箱",
    exampleBell: "顶栏通知铃铛",
    exampleSettings: "通知接收方式",
    exampleStates: "加载中、空状态与错误",
    title: "通知",
    newCount: (count: number) => `${count}条未读`,
    markAll: "全部标为已读",
    show: "显示",
    all: "全部",
    unread: "未读",
    caughtUp: "所有通知均已读完",
    backToList: "通知",
    bell: "通知",
    me: "林知夏",
    maya: "周予安",
    theo: "陈景行",
    priya: "许嘉宁",
    samuel: "赵明远",
    nora: "沈清禾",
    budget: "2027年度预算",
    budgetLine: "评论了《2027年度预算》",
    budgetVerb: "发表了评论",
    budgetText: "差旅费能挪到3月吗？今年的展会推迟了两周。",
    leave: "休假申请",
    leaveLine: "申请2月休假",
    leaveVerb: "申请休假5天",
    leaveText: "趁孩子放寒假带他们去滑雪，期间工作由许嘉宁代为处理。",
    when: "时间",
    leaveWhen: "2月15日（周一）至2月19日（周五）",
    left: "剩余假期",
    leaveLeft: "剩余9天（共15天）",
    approve: "批准",
    decline: "拒绝",
    approved: "已批准，并已通知陈景行。",
    declined: "已拒绝，并已通知陈景行。",
    move: "办公室搬迁",
    moveLine: "在《办公室搬迁》中提到了你",
    moveVerb: "提到了你",
    moveText: "知夏，你认识新房东，能帮忙问问什么时候拿钥匙吗？",
    review: "年度回顾",
    reviewLine: "邀请你参加“年度回顾”",
    reviewVerb: "向你发出了邀请",
    reviewText: "半小时，不用准备PPT。每人带一件今年最自豪的事来聊就好。",
    reviewWhen: "12月18日（周四）16:00至16:30",
    where: "地点",
    reviewWhere: "松竹会议室",
    accept: "接受",
    accepted: "已接受邀请，并已添加至你的日历。",
    refused: "已婉拒，并已通知赵明远。",
    plan: "三楼办公区工位安排表（含访客临时工位与实习生席位规划初稿）",
    planLine:
      "共享了《三楼办公区工位安排表（含访客临时工位与实习生席位规划初稿）》",
    planVerb: "共享了此文件",
    planText: "这是初稿，靠窗的工位还空着。",
    claim: "差旅报销",
    claimLine: "报销款项已打款",
    claimText: "款项将在两个工作日内汇入你的银行账户。",
    amount: "金额",
    claimAmount: "¥1,680.00",
    trip: "行程",
    claimTrip: "上海，11月",
    undo: "撤消",
    reply: "输入回复",
    send: "发送",
    today: "今天",
    yesterday: "昨天",
    earlier: "更早",
    monday: "周一",
    settings: "通知接收方式",
    matter: "通知类型",
    inApp: "应用内",
    byMail: "邮件",
    onPhone: "手机推送",
    setMentions: "提及与回复",
    setComments: "我的文件收到的评论",
    setRequests: "待我审批",
    setInvites: "日程邀请",
    setWeekly: "每周摘要",
    setSignIn: "新设备登录提醒",
    switchName: (matter: string, place: string) => `${matter}，${place}`,
    quiet: "下班后免打扰",
    quietText: "18:00至次日09:00暂停手机推送",
    state: "状态",
    stateLoading: "加载中",
    stateEmpty: "空",
    stateFailed: "错误",
    nothingYet: "暂无通知",
    nothingYetText: "当有人提到你或需要你处理事项时，会显示在这里。",
    failed: "无法加载通知",
    failedText: "请检查网络连接后重试。",
    tryAgain: "重试",
  },
  en: {
    justNow: "Just now",
    exampleInbox: "Inbox",
    exampleBell: "Bell in the header",
    exampleSettings: "Choosing what comes where",
    exampleStates: "Loading, empty, error",
    title: "Notifications",
    newCount: (count: number) => `${count} new`,
    markAll: "Mark all as read",
    show: "Show",
    all: "All",
    unread: "Unread",
    caughtUp: "You’re all caught up",
    backToList: "Notifications",
    bell: "Notifications",
    me: "Dana Reyes",
    maya: "Maya Reed",
    theo: "Theo Lang",
    priya: "Priya Nair",
    samuel: "Samuel Okafor",
    nora: "Nora Lindgren",
    budget: "2027 budget",
    budgetLine: "Commented on 2027 budget",
    budgetVerb: "commented",
    budgetText:
      "Can we move the travel costs to March? The trade show is two weeks later this year.",
    leave: "Time-off request",
    leaveLine: "Requested time off in February",
    leaveVerb: "requested five days off",
    leaveText:
      "Taking the kids skiing over school break. Priya is covering for me.",
    when: "When",
    leaveWhen: "Mon, Feb 15 to Fri, Feb 19",
    left: "Days left",
    leaveLeft: "9 of 20",
    approve: "Approve",
    decline: "Decline",
    approved: "Approved. Theo has been notified.",
    declined: "Declined. Theo has been notified.",
    move: "Office move",
    moveLine: "Mentioned you in Office move",
    moveVerb: "mentioned you",
    moveText:
      "Dana, you know the new landlord. Could you ask when we get the keys?",
    review: "Year in review",
    reviewLine: "Invited you to Year in review",
    reviewVerb: "invited you",
    reviewText: "Half an hour, no slides. Bring one thing you’re proud of.",
    reviewWhen: "Thu, Dec 18, 16:00 to 16:30",
    where: "Where",
    reviewWhere: "Garden Room",
    accept: "Accept",
    accepted: "You’re going. It’s on your calendar.",
    refused: "Declined. Samuel has been notified.",
    plan: "Seating plan for the third floor, including guests and interns",
    planLine:
      "Shared Seating plan for the third floor, including guests and interns",
    planVerb: "shared this file",
    planText: "First draft. The desks by the window are still open.",
    claim: "Travel expenses",
    claimLine: "Your reimbursement was sent",
    claimText:
      "The money will arrive in your account within two business days.",
    amount: "Amount",
    claimAmount: "$248.60",
    trip: "Trip",
    claimTrip: "Chicago, November",
    undo: "Undo",
    reply: "Write a reply",
    send: "Send",
    today: "Today",
    yesterday: "Yesterday",
    earlier: "Earlier",
    monday: "Mon",
    settings: "Where notifications go",
    matter: "Activity",
    inApp: "App",
    byMail: "Email",
    onPhone: "Mobile",
    setMentions: "Mentions and replies",
    setComments: "Comments on my files",
    setRequests: "Approval requests",
    setInvites: "Invitations",
    setWeekly: "Weekly summary",
    setSignIn: "New sign-ins",
    switchName: (matter: string, place: string) => `${matter}, ${place}`,
    quiet: "Quiet hours after work",
    quietText: "Pause mobile notifications from 18:00 to 09:00",
    state: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateFailed: "Error",
    nothingYet: "No notifications yet",
    nothingYetText:
      "When someone mentions you or needs your response, it’ll show up here.",
    failed: "Couldn’t load notifications",
    failedText: "Check your connection and try again.",
    tryAgain: "Try again",
  },
});

interface Answer {
  readonly label: string;
  readonly outcome: string;
}

interface News {
  readonly id: string;
  // Nobody where the app itself has something to say.
  readonly by?: string;
  readonly face?: AvatarFace;
  readonly matter: string;
  readonly line: string;
  readonly verb?: string;
  readonly text: string;
  readonly day: "today" | "yesterday" | "earlier";
  // Instead of the time, where the heading does not name the day.
  readonly weekday?: string;
  readonly at: number;
  readonly facts?: readonly (readonly [name: string, value: string])[];
  // Yes and no; without them one writes.
  readonly answers?: readonly [yes: Answer, no: Answer];
}

function useNews(): readonly News[] {
  const t = useTexts(texts);
  return [
    {
      id: "budget",
      by: t.maya,
      face: "strawberry",
      matter: t.budget,
      line: t.budgetLine,
      verb: t.budgetVerb,
      text: t.budgetText,
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: t.theo,
      face: "mugwort",
      matter: t.leave,
      line: t.leaveLine,
      verb: t.leaveVerb,
      text: t.leaveText,
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        [t.when, t.leaveWhen],
        [t.left, t.leaveLeft],
      ],
      answers: [
        { label: t.approve, outcome: t.approved },
        { label: t.decline, outcome: t.declined },
      ],
    },
    {
      id: "move",
      by: t.priya,
      face: "mandarin",
      matter: t.move,
      line: t.moveLine,
      verb: t.moveVerb,
      text: t.moveText,
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: t.samuel,
      face: "sesame",
      matter: t.review,
      line: t.reviewLine,
      verb: t.reviewVerb,
      text: t.reviewText,
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        [t.when, t.reviewWhen],
        [t.where, t.reviewWhere],
      ],
      answers: [
        { label: t.accept, outcome: t.accepted },
        { label: t.decline, outcome: t.refused },
      ],
    },
    {
      id: "plan",
      by: t.nora,
      face: "sakura",
      matter: t.plan,
      line: t.planLine,
      verb: t.planVerb,
      text: t.planText,
      day: "earlier",
      weekday: t.monday,
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: t.claim,
      line: t.claimLine,
      text: t.claimText,
      day: "earlier",
      weekday: t.monday,
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        [t.amount, t.claimAmount],
        [t.trip, t.claimTrip],
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

// A box 12 px around its rows, with a corner parallel to theirs.
const aroundRows = {
  "--enclosed-inset": "var(--space-6)",
  padding: "var(--enclosed-inset)",
  borderRadius: "var(--enclosing-radius)",
} as CSSProperties;

interface NewsListProps {
  readonly news: readonly News[];
  readonly unread: readonly string[];
  readonly opened?: string | undefined;
  readonly onOpen: (id: string) => void;
}

function throughRows(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step === undefined) return;
  const rows = [...event.currentTarget.querySelectorAll("button")];
  const row = rows[rows.indexOf(event.target as HTMLButtonElement) + step];
  event.preventDefault();
  row?.focus();
}

function NewsList({ news, unread, opened, onOpen }: NewsListProps) {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const headings = useId();
  const days = [
    ["today", t.today],
    ["yesterday", t.yesterday],
    ["earlier", t.earlier],
  ] as const;
  return (
    <div
      onKeyDown={throughRows}
      style={{ display: "grid", gap: "var(--space-6)" }}
    >
      {days.map(([day, heading]) => {
        const rows = news.filter((each) => each.day === day);
        return rows.length === 0 ? null : (
          <section key={day} style={{ minWidth: 0 }}>
            <ListLabel id={`${headings}-${day}`} style={{ paddingInline: 0 }}>
              {heading}
            </ListLabel>
            <List
              aria-labelledby={`${headings}-${day}`}
              style={{ gap: "var(--space-2)" }}
            >
              {rows.map(({ id, by, face, matter, line, weekday, at }) => (
                <ListItem key={id}>
                  <ListRow
                    unread={unread.includes(id)}
                    selected={opened === id}
                    onClick={() => onOpen(id)}
                  >
                    {by === undefined ? (
                      <Icon icon={ReceiptText} sign />
                    ) : (
                      <Avatar name={by} face={face} aria-hidden />
                    )}
                    <ListText
                      lines={1}
                      title={by ?? matter}
                      description={line}
                      meta={weekday ?? formatClock(at, locale)}
                    />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </section>
        );
      })}
    </div>
  );
}

function Matter({ news }: { readonly news: News }) {
  const t = useTexts(texts);
  const { by, face, matter, verb, text, at, facts, answers } = news;
  const [outcome, setOutcome] = useState<string>();
  const [draft, setDraft] = useState("");
  const [replies, setReplies] = useState<readonly string[]>([]);
  const send = () => {
    const said = draft.trim();
    if (said === "") return;
    setReplies((now) => [...now, said]);
    setDraft("");
  };
  return (
    <Card style={{ gap: "var(--section-air)" }}>
      <CardHeader>
        <CardTitle>{matter}</CardTitle>
      </CardHeader>
      <Timeline line={false}>
        <TimelineItem
          {...(by === undefined ? { icon: ReceiptText } : { by, face })}
          title={verb}
          at={at}
        >
          {text}
        </TimelineItem>
        {replies.map((reply, index) => (
          <TimelineItem key={index} by={t.me} face="plain" at={t.justNow}>
            {reply}
          </TimelineItem>
        ))}
      </Timeline>
      {facts !== undefined && (
        <DescriptionList items={facts} style={{ wordBreak: "keep-all" }} />
      )}
      {answers !== undefined ? (
        <ContentTransition value={outcome ?? ""}>
          {outcome === undefined ? (
            <CardFooter style={{ maxWidth: 320, paddingTop: 0 }}>
              <Button
                tone="primary"
                onClick={() => setOutcome(answers[0].outcome)}
              >
                {answers[0].label}
              </Button>
              <Button
                tone="secondary"
                onClick={() => setOutcome(answers[1].outcome)}
              >
                {answers[1].label}
              </Button>
            </CardFooter>
          ) : (
            <Notice
              tone={outcome === answers[0].outcome ? "success" : "neutral"}
              actions={
                <Button
                  tone="secondary"
                  size="compact"
                  leading={<Icon icon={Undo2} />}
                  onClick={() => setOutcome(undefined)}
                >
                  {t.undo}
                </Button>
              }
            >
              {outcome}
            </Notice>
          )}
        </ContentTransition>
      ) : (
        by !== undefined && (
          <Textarea
            aria-label={t.reply}
            placeholder={t.reply}
            minRows={2}
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            footer={
              <Button
                tone="primary"
                size="small"
                disabled={draft.trim() === ""}
                onClick={send}
                style={{ marginInlineStart: "auto" }}
              >
                {t.send}
              </Button>
            }
          />
        )
      )}
    </Card>
  );
}

function Inbox() {
  const t = useTexts(texts);
  const news = useNews();
  const isPhone = useNarrow(700);
  const [unread, setUnread] = useState<readonly string[]>([
    "leave",
    "move",
    "review",
  ]);
  const [shown, setShown] = useState<"all" | "unread">("all");
  // On a phone nothing is open until one chooses it.
  const [chosen, setChosen] = useState<string>();
  const opened = chosen ?? (isPhone ? undefined : "budget");
  const open = (id: string) => {
    setChosen(id);
    setUnread((now) => now.filter((each) => each !== id));
  };
  const listed =
    shown === "all"
      ? news
      : news.filter(({ id }) => unread.includes(id) || id === chosen);
  const matter = news.find(({ id }) => id === opened);
  const list = (
    <Card className="ui-encloses" style={aroundRows}>
      <SegmentedControl
        label={t.show}
        size="compact"
        fill
        options={[
          { value: "all", label: t.all },
          { value: "unread", label: t.unread },
        ]}
        value={shown}
        onValueChange={setShown}
      />
      {listed.length === 0 ? (
        <EmptyState icon={CircleCheckBig} title={t.caughtUp} />
      ) : (
        <NewsList
          news={listed}
          unread={unread}
          opened={isPhone ? undefined : opened}
          onOpen={open}
        />
      )}
    </Card>
  );
  const detail = matter !== undefined && (
    <PageColumn>
      {isPhone && (
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setChosen(undefined)}
          style={{ alignSelf: "flex-start" }}
        >
          {t.backToList}
        </Button>
      )}
      {news.map(
        (each) => each.id === opened && <Matter key={each.id} news={each} />,
      )}
    </PageColumn>
  );
  return (
    <div style={{ width: "100%", height: 700 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={Bell}
            title={t.title}
            status={
              unread.length > 0 && (
                <Badge leading={null}>{t.newCount(unread.length)}</Badge>
              )
            }
          />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label={t.markAll}
                tone="secondary"
                tooltipAlign="end"
                disabled={unread.length === 0}
                onClick={() => setUnread([])}
              >
                <Icon icon={CheckCheck} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={CheckCheck} />}
                disabled={unread.length === 0}
                onClick={() => setUnread([])}
              >
                {t.markAll}
              </Button>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <PageBody>
            <ScrollArea key={opened ?? "list"}>{detail || list}</ScrollArea>
          </PageBody>
        ) : (
          <PageBody columns="minmax(0, 360px) minmax(0, 640px)">
            <ScrollArea>{list}</ScrollArea>
            <ScrollArea key={opened}>{detail}</ScrollArea>
          </PageBody>
        )}
      </Page>
    </div>
  );
}

function BellInHeader() {
  const t = useTexts(texts);
  const news = useNews();
  const [unread, setUnread] = useState<readonly string[]>([
    "leave",
    "move",
    "review",
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [place, setPlace] = useState("budget");
  const matter = news.find(({ id }) => id === place) ?? news[0]!;
  return (
    <div style={{ width: "100%", height: 480 }}>
      <Page>
        <PageHeader>
          <PageTitle title={matter.matter} />
          <PageHeaderActions>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger
                render={
                  <IconButton
                    label={t.bell}
                    tone="secondary"
                    {...(unread.length > 0 && { count: unread.length })}
                    tooltip={false}
                  >
                    <Icon icon={Bell} size={20} />
                  </IconButton>
                }
              />
              <PopoverContent
                align="end"
                padded
                className="ui-encloses"
                style={{ ...aroundRows, width: 380 }}
              >
                <PopoverTitle
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {t.title}
                  {unread.length > 0 && (
                    <Badge leading={null}>{t.newCount(unread.length)}</Badge>
                  )}
                </PopoverTitle>
                <ScrollArea
                  style={
                    {
                      "--scroll-track-inset": "-14px",
                      flexShrink: 1,
                      maxHeight: 360,
                    } as CSSProperties
                  }
                >
                  <NewsList
                    news={news}
                    unread={unread}
                    onOpen={(id) => {
                      setPlace(id);
                      setUnread((now) => now.filter((each) => each !== id));
                      setIsOpen(false);
                    }}
                  />
                </ScrollArea>
                <Button
                  tone="secondary"
                  leading={<Icon icon={CheckCheck} />}
                  disabled={unread.length === 0}
                  onClick={() => setUnread([])}
                >
                  {t.markAll}
                </Button>
              </PopoverContent>
            </Popover>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 560px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea key={place}>
            <PageColumn>
              <Matter news={matter} />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
    </div>
  );
}

type Place = "app" | "mail" | "phone";

function Settings() {
  const t = useTexts(texts);
  const [on, setOn] = useState<readonly string[]>([
    "mentions app",
    "mentions phone",
    "comments app",
    "requests app",
    "requests mail",
    "requests phone",
    "invites app",
    "invites mail",
    "weekly mail",
    "signIn app",
    "signIn mail",
  ]);
  const [isQuiet, setIsQuiet] = useState(true);
  const places: readonly (readonly [Place, string])[] = [
    ["app", t.inApp],
    ["mail", t.byMail],
    ["phone", t.onPhone],
  ];
  const matters = [
    ["mentions", t.setMentions],
    ["comments", t.setComments],
    ["requests", t.setRequests],
    ["invites", t.setInvites],
    ["weekly", t.setWeekly],
    ["signIn", t.setSignIn],
  ] as const;
  return (
    <Card size="large" style={{ width: 600 }}>
      <CardHeader>
        <CardTitle>{t.settings}</CardTitle>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t.matter}</TableHead>
            {places.map(([place, name]) => (
              <TableHead key={place} style={{ textAlign: "center" }}>
                {name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {matters.map(([matter, name]) => (
            <TableRow key={matter}>
              <TableHead scope="row">{name}</TableHead>
              {places.map(([place, placeName]) => {
                const id = `${matter} ${place}`;
                return (
                  <TableCell key={place}>
                    <Switch
                      size="small"
                      style={{ marginInline: "auto" }}
                      label={t.switchName(name, placeName)}
                      disabled={id === "signIn mail"}
                      checked={on.includes(id)}
                      onCheckedChange={(checked) =>
                        setOn((now) =>
                          checked
                            ? [...now, id]
                            : now.filter((each) => each !== id),
                        )
                      }
                    />
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <FormControlLabel
        control={<Switch checked={isQuiet} onCheckedChange={setIsQuiet} />}
        description={t.quietText}
        controlAtEnd
      >
        {t.quiet}
      </FormControlLabel>
    </Card>
  );
}

function BeforeTheList() {
  const t = useTexts(texts);
  const [state, setState] = useState("empty");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("empty"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "empty", label: t.stateEmpty },
          { value: "failed", label: t.stateFailed },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 480, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title={t.failed}
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  {t.tryAgain}
                </Button>
              }
            >
              {t.failedText}
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Bell}
              title={t.nothingYet}
              description={t.nothingYetText}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function NotificationsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleInbox} flush of={Inbox} />
      <Example title={t.exampleBell} flush of={BellInHeader} />
      <Example title={t.exampleSettings} ground="desk" of={Settings} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheList} />
    </Examples>
  );
}
