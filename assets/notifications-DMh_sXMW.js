var e={texts:{justNow:`剛剛`,exampleInbox:`收件匣`,exampleBell:`頂端通知鈴鐺`,exampleSettings:`通知接收方式`,exampleStates:`載入中、空白與錯誤`,title:`通知`,newCount:e=>`${e}則未讀`,markAll:`全部標為已讀`,show:`顯示`,all:`全部`,unread:`未讀`,caughtUp:`所有通知都看過了`,backToList:`通知`,bell:`通知`,me:`林知夏`,maya:`周予安`,theo:`陳景行`,priya:`許嘉寧`,samuel:`趙明遠`,nora:`沈清禾`,budget:`2027年度預算`,budgetLine:`在「2027年度預算」留言`,budgetVerb:`留了言`,budgetText:`差旅費可以挪到3月嗎？今年的展覽延後了兩週。`,leave:`休假申請`,leaveLine:`申請2月休假`,leaveVerb:`申請休假5天`,leaveText:`趁孩子放寒假帶他們去滑雪，期間的工作許嘉寧會幫忙代理。`,when:`時間`,leaveWhen:`2月15日（週一）至2月19日（週五）`,left:`剩餘天數`,leaveLeft:`剩餘9天（共14天）`,approve:`核准`,decline:`婉拒`,approved:`已核准，並已通知陳景行。`,declined:`已婉拒，並已通知陳景行。`,move:`辦公室搬遷`,moveLine:`在「辦公室搬遷」中提及了你`,moveVerb:`提及了你`,moveText:`知夏，妳認識新房東，可以幫忙問一下什麼時候拿鑰匙嗎？`,review:`年度回顧`,reviewLine:`邀請你參加「年度回顧」`,reviewVerb:`邀請了你`,reviewText:`半小時，不用準備簡報。帶一件你今年最有成就感的事來分享就好。`,reviewWhen:`12月18日（週四）16:00至16:30`,where:`地點`,reviewWhere:`玉山會議室`,accept:`參加`,accepted:`已回覆參加，並已加入你的行事曆。`,refused:`已婉拒，並已通知趙明遠。`,plan:`三樓辦公區座位配置圖（含訪客臨時座位與實習生席位規劃初稿）`,planLine:`共用了「三樓辦公區座位配置圖（含訪客臨時座位與實習生席位規劃初稿）」`,planVerb:`共用了此檔案`,planText:`這是初稿，靠窗的座位還空著。`,claim:`差旅費報支`,claimLine:`報支款項已撥款`,claimText:`款項將於兩個營業日內匯入你的帳戶。`,amount:`金額`,claimAmount:`NT$7,850`,trip:`出差行程`,claimTrip:`高雄，11月`,undo:`復原`,reply:`撰寫回覆`,send:`傳送`,today:`今天`,yesterday:`昨天`,earlier:`更早`,monday:`週一`,settings:`通知接收方式`,matter:`通知類型`,inApp:`應用程式`,byMail:`郵件`,onPhone:`手機推播`,setMentions:`提及與回覆`,setComments:`我的檔案收到的留言`,setRequests:`簽核要求`,setInvites:`活動邀請`,setWeekly:`每週摘要`,setSignIn:`新裝置登入通知`,switchName:(e,t)=>`${e}，${t}`,quiet:`下班後勿擾`,quietText:`18:00至隔日09:00暫停手機推播`,state:`狀態`,stateLoading:`載入中`,stateEmpty:`空白`,stateFailed:`錯誤`,nothingYet:`目前沒有任何通知`,nothingYetText:`當有人提及你或需要你回覆時，會顯示在這裡。`,failed:`無法載入通知`,failedText:`請檢查網路連線，然後再試一次。`,tryAgain:`重試`},code:{inbox:`import {
  ArrowLeft,
  Bell,
  CheckCheck,
  CircleCheckBig,
  ReceiptText,
  Undo2,
} from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useId, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { formatClock } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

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
  return [
    {
      id: "budget",
      by: "周予安",
      face: "strawberry",
      matter: "2027年度預算",
      line: "在「2027年度預算」留言",
      verb: "留了言",
      text: "差旅費可以挪到3月嗎？今年的展覽延後了兩週。",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "陳景行",
      face: "mugwort",
      matter: "休假申請",
      line: "申請2月休假",
      verb: "申請休假5天",
      text: "趁孩子放寒假帶他們去滑雪，期間的工作許嘉寧會幫忙代理。",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["時間", "2月15日（週一）至2月19日（週五）"],
        ["剩餘天數", "剩餘9天（共14天）"],
      ],
      answers: [
        { label: "核准", outcome: "已核准，並已通知陳景行。" },
        { label: "婉拒", outcome: "已婉拒，並已通知陳景行。" },
      ],
    },
    {
      id: "move",
      by: "許嘉寧",
      face: "mandarin",
      matter: "辦公室搬遷",
      line: "在「辦公室搬遷」中提及了你",
      verb: "提及了你",
      text: "知夏，妳認識新房東，可以幫忙問一下什麼時候拿鑰匙嗎？",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "趙明遠",
      face: "sesame",
      matter: "年度回顧",
      line: "邀請你參加「年度回顧」",
      verb: "邀請了你",
      text: "半小時，不用準備簡報。帶一件你今年最有成就感的事來分享就好。",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["時間", "12月18日（週四）16:00至16:30"],
        ["地點", "玉山會議室"],
      ],
      answers: [
        { label: "參加", outcome: "已回覆參加，並已加入你的行事曆。" },
        { label: "婉拒", outcome: "已婉拒，並已通知趙明遠。" },
      ],
    },
    {
      id: "plan",
      by: "沈清禾",
      face: "sakura",
      matter: "三樓辦公區座位配置圖（含訪客臨時座位與實習生席位規劃初稿）",
      line: "共用了「三樓辦公區座位配置圖（含訪客臨時座位與實習生席位規劃初稿）」",
      verb: "共用了此檔案",
      text: "這是初稿，靠窗的座位還空著。",
      day: "earlier",
      weekday: "週一",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "差旅費報支",
      line: "報支款項已撥款",
      text: "款項將於兩個營業日內匯入你的帳戶。",
      day: "earlier",
      weekday: "週一",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["金額", "NT$7,850"],
        ["出差行程", "高雄，11月"],
      ],
    },
  ];
}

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
  const locale = useUiLocale();
  const headings = useId();
  const days = [
    ["today", "今天"],
    ["yesterday", "昨天"],
    ["earlier", "更早"],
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
            <ListLabel id={\`\${headings}-\${day}\`}>{heading}</ListLabel>
            <List
              aria-labelledby={\`\${headings}-\${day}\`}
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
          <TimelineItem key={index} by="林知夏" face="plain" at="剛剛">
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
                  復原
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
            aria-label="撰寫回覆"
            placeholder="撰寫回覆"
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
                傳送
              </Button>
            }
          />
        )
      )}
    </Card>
  );
}

export function Inbox() {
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
        label="顯示"
        size="compact"
        fill
        options={[
          { value: "all", label: "全部" },
          { value: "unread", label: "未讀" },
        ]}
        value={shown}
        onValueChange={setShown}
      />
      {listed.length === 0 ? (
        <EmptyState icon={CircleCheckBig} title="所有通知都看過了" />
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
          通知
        </Button>
      )}
      {news.map(
        (each) => each.id === opened && <Matter key={each.id} news={each} />,
      )}
    </PageColumn>
  );
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={Bell}
            title="通知"
            status={
              unread.length > 0 && (
                <Badge leading={null}>{\`\${unread.length}則未讀\`}</Badge>
              )
            }
          />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label="全部標為已讀"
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
                全部標為已讀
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
}`,"bell-in-header":`import { Bell, CheckCheck, ReceiptText, Undo2 } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useId, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { Notice } from "./ui/notice";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { formatClock } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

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
  return [
    {
      id: "budget",
      by: "周予安",
      face: "strawberry",
      matter: "2027年度預算",
      line: "在「2027年度預算」留言",
      verb: "留了言",
      text: "差旅費可以挪到3月嗎？今年的展覽延後了兩週。",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "陳景行",
      face: "mugwort",
      matter: "休假申請",
      line: "申請2月休假",
      verb: "申請休假5天",
      text: "趁孩子放寒假帶他們去滑雪，期間的工作許嘉寧會幫忙代理。",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["時間", "2月15日（週一）至2月19日（週五）"],
        ["剩餘天數", "剩餘9天（共14天）"],
      ],
      answers: [
        { label: "核准", outcome: "已核准，並已通知陳景行。" },
        { label: "婉拒", outcome: "已婉拒，並已通知陳景行。" },
      ],
    },
    {
      id: "move",
      by: "許嘉寧",
      face: "mandarin",
      matter: "辦公室搬遷",
      line: "在「辦公室搬遷」中提及了你",
      verb: "提及了你",
      text: "知夏，妳認識新房東，可以幫忙問一下什麼時候拿鑰匙嗎？",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "趙明遠",
      face: "sesame",
      matter: "年度回顧",
      line: "邀請你參加「年度回顧」",
      verb: "邀請了你",
      text: "半小時，不用準備簡報。帶一件你今年最有成就感的事來分享就好。",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["時間", "12月18日（週四）16:00至16:30"],
        ["地點", "玉山會議室"],
      ],
      answers: [
        { label: "參加", outcome: "已回覆參加，並已加入你的行事曆。" },
        { label: "婉拒", outcome: "已婉拒，並已通知趙明遠。" },
      ],
    },
    {
      id: "plan",
      by: "沈清禾",
      face: "sakura",
      matter: "三樓辦公區座位配置圖（含訪客臨時座位與實習生席位規劃初稿）",
      line: "共用了「三樓辦公區座位配置圖（含訪客臨時座位與實習生席位規劃初稿）」",
      verb: "共用了此檔案",
      text: "這是初稿，靠窗的座位還空著。",
      day: "earlier",
      weekday: "週一",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "差旅費報支",
      line: "報支款項已撥款",
      text: "款項將於兩個營業日內匯入你的帳戶。",
      day: "earlier",
      weekday: "週一",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["金額", "NT$7,850"],
        ["出差行程", "高雄，11月"],
      ],
    },
  ];
}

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
  const locale = useUiLocale();
  const headings = useId();
  const days = [
    ["today", "今天"],
    ["yesterday", "昨天"],
    ["earlier", "更早"],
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
            <ListLabel id={\`\${headings}-\${day}\`}>{heading}</ListLabel>
            <List
              aria-labelledby={\`\${headings}-\${day}\`}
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
          <TimelineItem key={index} by="林知夏" face="plain" at="剛剛">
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
                  復原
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
            aria-label="撰寫回覆"
            placeholder="撰寫回覆"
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
                傳送
              </Button>
            }
          />
        )
      )}
    </Card>
  );
}

export function BellInHeader() {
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
                    label="通知"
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
                  通知
                  {unread.length > 0 && (
                    <Badge leading={null}>{\`\${unread.length}則未讀\`}</Badge>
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
                  全部標為已讀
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
}`,settings:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type Place = "app" | "mail" | "phone";

export function Settings() {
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
    ["app", "應用程式"],
    ["mail", "郵件"],
    ["phone", "手機推播"],
  ];
  const matters = [
    ["mentions", "提及與回覆"],
    ["comments", "我的檔案收到的留言"],
    ["requests", "簽核要求"],
    ["invites", "活動邀請"],
    ["weekly", "每週摘要"],
    ["signIn", "新裝置登入通知"],
  ] as const;
  return (
    <Card size="large" style={{ width: 600 }}>
      <CardHeader>
        <CardTitle>通知接收方式</CardTitle>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>通知類型</TableHead>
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
                const id = \`\${matter} \${place}\`;
                return (
                  <TableCell key={place}>
                    <Switch
                      size="small"
                      style={{ marginInline: "auto" }}
                      label={\`\${name}，\${placeName}\`}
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
        description="18:00至隔日09:00暫停手機推播"
        controlAtEnd
      >
        下班後勿擾
      </FormControlLabel>
    </Card>
  );
}`,"before-the-list":`import { Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheList() {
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "empty", label: "空白" },
          { value: "failed", label: "錯誤" },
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
              title="無法載入通知"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  重試
                </Button>
              }
            >
              請檢查網路連線，然後再試一次。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Bell}
              title="目前沒有任何通知"
              description="當有人提及你或需要你回覆時，會顯示在這裡。"
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};