var e={texts:{justNow:`방금`,exampleInbox:`수신함`,exampleBell:`헤더 알림 벨`,exampleSettings:`수신 방법 설정`,exampleStates:`불러오는 중, 비어 있음, 오류`,title:`알림`,newCount:e=>`새 알림 ${e}개`,markAll:`모두 읽음 처리`,show:`표시`,all:`전체`,unread:`안 읽음`,caughtUp:`새 알림을 모두 확인했습니다`,backToList:`알림`,bell:`알림`,me:`김서연`,maya:`이지은`,theo:`박현우`,priya:`최수빈`,samuel:`정재훈`,nora:`한유진`,budget:`2027년도 예산안`,budgetLine:`‘2027년도 예산안’에 댓글을 남김`,budgetVerb:`님이 댓글을 남겼습니다`,budgetText:`출장비를 3월로 옮길 수 있을까요? 올해 박람회가 2주 늦춰져서요.`,leave:`휴가 신청`,leaveLine:`2월 휴가 신청`,leaveVerb:`님이 5일 휴가를 신청했습니다`,leaveText:`아이들 방학에 맞춰 스키장에 다녀오려고 합니다. 업무는 최수빈 님이 대신 봐주기로 했습니다.`,when:`일시`,leaveWhen:`2월 15일(월)~2월 19일(금)`,left:`잔여 연차`,leaveLeft:`15일 중 9일`,approve:`승인`,decline:`반려`,approved:`승인했습니다. 박현우 님에게 알림을 보냈습니다.`,declined:`반려했습니다. 박현우 님에게 알림을 보냈습니다.`,move:`사무실 이전`,moveLine:`‘사무실 이전’에서 회원님을 언급함`,moveVerb:`님이 회원님을 언급했습니다`,moveText:`서연 님, 새 건물 임대인과 아시는 사이죠? 열쇠를 언제 받을 수 있는지 여쭤봐 주실 수 있을까요?`,review:`연말 회고`,reviewLine:`‘연말 회고’ 회의에 초대함`,reviewVerb:`님이 회원님을 초대했습니다`,reviewText:`30분간 슬라이드 없이 진행합니다. 올해 가장 뿌듯했던 일 하나만 생각해 오세요.`,reviewWhen:`12월 18일(목) 오후 4:00~4:30`,where:`장소`,reviewWhere:`소나무 회의실`,accept:`수락`,accepted:`수락했습니다. 캘린더에 일정이 추가되었습니다.`,refused:`거절했습니다. 정재훈 님에게 알림을 보냈습니다.`,plan:`3층 사무실 자리 배치도 초안(외부 방문객 좌석 및 인턴석 포함)`,planLine:`‘3층 사무실 자리 배치도 초안(외부 방문객 좌석 및 인턴석 포함)’ 공유`,planVerb:`님이 이 파일을 공유했습니다`,planText:`초안입니다. 창가 쪽 자리는 아직 비어 있습니다.`,claim:`출장비 정산`,claimLine:`정산금 지급이 완료되었습니다`,claimText:`영업일 기준 2일 이내에 계좌로 입금됩니다.`,amount:`금액`,claimAmount:`342,000원`,trip:`출장지`,claimTrip:`부산, 11월`,undo:`실행 취소`,reply:`답글 입력`,send:`보내기`,today:`오늘`,yesterday:`어제`,earlier:`이전`,monday:`월`,settings:`알림 수신 설정`,matter:`항목`,inApp:`앱`,byMail:`이메일`,onPhone:`모바일`,setMentions:`언급 및 답글`,setComments:`내 파일의 댓글`,setRequests:`승인 요청`,setInvites:`초대`,setWeekly:`주간 요약`,setSignIn:`새 기기 로그인`,switchName:(e,t)=>`${e}, ${t}`,quiet:`업무 외 시간 알림 끄기`,quietText:`오후 6:00부터 오전 9:00까지 모바일 알림을 보내지 않습니다`,state:`상태`,stateLoading:`불러오는 중`,stateEmpty:`비어 있음`,stateFailed:`오류`,nothingYet:`아직 알림이 없습니다`,nothingYetText:`누군가 회원님을 언급하거나 확인을 요청하면 여기에 표시됩니다.`,failed:`알림을 불러오지 못했습니다`,failedText:`네트워크 연결을 확인한 뒤 다시 시도해 주세요.`,tryAgain:`다시 시도`},code:{inbox:`import {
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
      by: "이지은",
      face: "strawberry",
      matter: "2027년도 예산안",
      line: "‘2027년도 예산안’에 댓글을 남김",
      verb: "님이 댓글을 남겼습니다",
      text: "출장비를 3월로 옮길 수 있을까요? 올해 박람회가 2주 늦춰져서요.",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "박현우",
      face: "mugwort",
      matter: "휴가 신청",
      line: "2월 휴가 신청",
      verb: "님이 5일 휴가를 신청했습니다",
      text: "아이들 방학에 맞춰 스키장에 다녀오려고 합니다. 업무는 최수빈 님이 대신 봐주기로 했습니다.",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["일시", "2월 15일(월)~2월 19일(금)"],
        ["잔여 연차", "15일 중 9일"],
      ],
      answers: [
        {
          label: "승인",
          outcome: "승인했습니다. 박현우 님에게 알림을 보냈습니다.",
        },
        {
          label: "반려",
          outcome: "반려했습니다. 박현우 님에게 알림을 보냈습니다.",
        },
      ],
    },
    {
      id: "move",
      by: "최수빈",
      face: "mandarin",
      matter: "사무실 이전",
      line: "‘사무실 이전’에서 회원님을 언급함",
      verb: "님이 회원님을 언급했습니다",
      text: "서연 님, 새 건물 임대인과 아시는 사이죠? 열쇠를 언제 받을 수 있는지 여쭤봐 주실 수 있을까요?",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "정재훈",
      face: "sesame",
      matter: "연말 회고",
      line: "‘연말 회고’ 회의에 초대함",
      verb: "님이 회원님을 초대했습니다",
      text: "30분간 슬라이드 없이 진행합니다. 올해 가장 뿌듯했던 일 하나만 생각해 오세요.",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["일시", "12월 18일(목) 오후 4:00~4:30"],
        ["장소", "소나무 회의실"],
      ],
      answers: [
        {
          label: "수락",
          outcome: "수락했습니다. 캘린더에 일정이 추가되었습니다.",
        },
        {
          label: "반려",
          outcome: "거절했습니다. 정재훈 님에게 알림을 보냈습니다.",
        },
      ],
    },
    {
      id: "plan",
      by: "한유진",
      face: "sakura",
      matter: "3층 사무실 자리 배치도 초안(외부 방문객 좌석 및 인턴석 포함)",
      line: "‘3층 사무실 자리 배치도 초안(외부 방문객 좌석 및 인턴석 포함)’ 공유",
      verb: "님이 이 파일을 공유했습니다",
      text: "초안입니다. 창가 쪽 자리는 아직 비어 있습니다.",
      day: "earlier",
      weekday: "월",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "출장비 정산",
      line: "정산금 지급이 완료되었습니다",
      text: "영업일 기준 2일 이내에 계좌로 입금됩니다.",
      day: "earlier",
      weekday: "월",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["금액", "342,000원"],
        ["출장지", "부산, 11월"],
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
    ["today", "오늘"],
    ["yesterday", "어제"],
    ["earlier", "이전"],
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
          <TimelineItem key={index} by="김서연" face="plain" at="방금">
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
                  실행 취소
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
            aria-label="답글 입력"
            placeholder="답글 입력"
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
                보내기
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
        label="표시"
        size="compact"
        fill
        options={[
          { value: "all", label: "전체" },
          { value: "unread", label: "안 읽음" },
        ]}
        value={shown}
        onValueChange={setShown}
      />
      {listed.length === 0 ? (
        <EmptyState icon={CircleCheckBig} title="새 알림을 모두 확인했습니다" />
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
          알림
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
            title="알림"
            status={
              unread.length > 0 && (
                <Badge leading={null}>{\`새 알림 \${unread.length}개\`}</Badge>
              )
            }
          />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label="모두 읽음 처리"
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
                모두 읽음 처리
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
      by: "이지은",
      face: "strawberry",
      matter: "2027년도 예산안",
      line: "‘2027년도 예산안’에 댓글을 남김",
      verb: "님이 댓글을 남겼습니다",
      text: "출장비를 3월로 옮길 수 있을까요? 올해 박람회가 2주 늦춰져서요.",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "박현우",
      face: "mugwort",
      matter: "휴가 신청",
      line: "2월 휴가 신청",
      verb: "님이 5일 휴가를 신청했습니다",
      text: "아이들 방학에 맞춰 스키장에 다녀오려고 합니다. 업무는 최수빈 님이 대신 봐주기로 했습니다.",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["일시", "2월 15일(월)~2월 19일(금)"],
        ["잔여 연차", "15일 중 9일"],
      ],
      answers: [
        {
          label: "승인",
          outcome: "승인했습니다. 박현우 님에게 알림을 보냈습니다.",
        },
        {
          label: "반려",
          outcome: "반려했습니다. 박현우 님에게 알림을 보냈습니다.",
        },
      ],
    },
    {
      id: "move",
      by: "최수빈",
      face: "mandarin",
      matter: "사무실 이전",
      line: "‘사무실 이전’에서 회원님을 언급함",
      verb: "님이 회원님을 언급했습니다",
      text: "서연 님, 새 건물 임대인과 아시는 사이죠? 열쇠를 언제 받을 수 있는지 여쭤봐 주실 수 있을까요?",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "정재훈",
      face: "sesame",
      matter: "연말 회고",
      line: "‘연말 회고’ 회의에 초대함",
      verb: "님이 회원님을 초대했습니다",
      text: "30분간 슬라이드 없이 진행합니다. 올해 가장 뿌듯했던 일 하나만 생각해 오세요.",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["일시", "12월 18일(목) 오후 4:00~4:30"],
        ["장소", "소나무 회의실"],
      ],
      answers: [
        {
          label: "수락",
          outcome: "수락했습니다. 캘린더에 일정이 추가되었습니다.",
        },
        {
          label: "반려",
          outcome: "거절했습니다. 정재훈 님에게 알림을 보냈습니다.",
        },
      ],
    },
    {
      id: "plan",
      by: "한유진",
      face: "sakura",
      matter: "3층 사무실 자리 배치도 초안(외부 방문객 좌석 및 인턴석 포함)",
      line: "‘3층 사무실 자리 배치도 초안(외부 방문객 좌석 및 인턴석 포함)’ 공유",
      verb: "님이 이 파일을 공유했습니다",
      text: "초안입니다. 창가 쪽 자리는 아직 비어 있습니다.",
      day: "earlier",
      weekday: "월",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "출장비 정산",
      line: "정산금 지급이 완료되었습니다",
      text: "영업일 기준 2일 이내에 계좌로 입금됩니다.",
      day: "earlier",
      weekday: "월",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["금액", "342,000원"],
        ["출장지", "부산, 11월"],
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
    ["today", "오늘"],
    ["yesterday", "어제"],
    ["earlier", "이전"],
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
          <TimelineItem key={index} by="김서연" face="plain" at="방금">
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
                  실행 취소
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
            aria-label="답글 입력"
            placeholder="답글 입력"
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
                보내기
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
                    label="알림"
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
                  알림
                  {unread.length > 0 && (
                    <Badge leading={null}>{\`새 알림 \${unread.length}개\`}</Badge>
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
                  모두 읽음 처리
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
    ["app", "앱"],
    ["mail", "이메일"],
    ["phone", "모바일"],
  ];
  const matters = [
    ["mentions", "언급 및 답글"],
    ["comments", "내 파일의 댓글"],
    ["requests", "승인 요청"],
    ["invites", "초대"],
    ["weekly", "주간 요약"],
    ["signIn", "새 기기 로그인"],
  ] as const;
  return (
    <Card size="large" style={{ width: 600 }}>
      <CardHeader>
        <CardTitle>알림 수신 설정</CardTitle>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>항목</TableHead>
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
                      label={\`\${name}, \${placeName}\`}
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
        description="오후 6:00부터 오전 9:00까지 모바일 알림을 보내지 않습니다"
        controlAtEnd
      >
        업무 외 시간 알림 끄기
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
        label="상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "empty", label: "비어 있음" },
          { value: "failed", label: "오류" },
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
              title="알림을 불러오지 못했습니다"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  다시 시도
                </Button>
              }
            >
              네트워크 연결을 확인한 뒤 다시 시도해 주세요.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Bell}
              title="아직 알림이 없습니다"
              description="누군가 회원님을 언급하거나 확인을 요청하면 여기에 표시됩니다."
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};