var e={texts:{beside:`가로 분할`,besideNote:`가운데 핸들을 끌어 너비를 조절하고, 두 번 클릭하면 원래 크기로 돌아갑니다.`,trip:`주말 강릉 여행`,tripNote:`오전 9시 KTX, 항구 근처 숙소`,tripText:`토요일 오전 9시 KTX를 타고 가서 숙소에 짐부터 맡기기. 점심으로 장칼국수 먹고 해변 산책로 따라 걷기. 일요일에는 늦잠 자고 바다 보면서 커피 마시다 오기. 비 오면 박물관 들르기.`,gift:`어머니 생신 선물`,giftNote:`양산 겸용 우산이나 지난번에 말씀하신 다기 세트`,books:`도서관 반납할 책`,booksNote:`금요일까지 세 권 모두 반납`,rail:`아이콘 레일로 접기`,railNote:`최소 너비보다 훨씬 좁게 끌면 툴팁이 달린 아이콘 레일로 접힙니다.`,railFold:`사이드바 접기`,railOpen:`사이드바 펼치기`,railPlaces:`메뉴`,railHome:`나래공방`,settings:`설정`,inbox:`수신함`,inboxNote:`안 읽은 메시지 12개. 최유진 님이 납품 일정을 문의했습니다.`,calendar:`일정`,calendarNote:`오늘 오전 11시 주간 회의, 오후 3시 시제품 검수.`,voices:`고객 의견`,voicesNote:`새 응답 3건, 모두 손잡이 그립감이 좋아졌다는 반응입니다.`,files:`파일`,filesNote:`어젯밤 한동현 님이 봄 카탈로그 초안을 검토했습니다.`,railTeam:`팀`,members:`구성원`,membersNote:`7명 근무 중. 이수빈 님은 오늘 연차입니다.`,reports:`보고서`,reportsNote:`11월 정산 완료. 12월 보고서는 다음 주 금요일 마감입니다.`,three:`3단 패널`,threeNote:`핸들을 끌면 맞닿아 있는 두 패널의 크기만 조절됩니다.`,above:`세로 분할`,collapsing:`접을 수 있는 패널`,collapsingNote:`collapsible을 전달하면 minSize 너머로 끌거나 버튼을 눌러 패널을 완전히 접을 수 있습니다.`,remembered:`크기 기억`,rememberedNote:`storageKey를 지정하면 다시 방문해도 조절해 둔 패널 크기가 유지됩니다.`,mail:`목록과 상세 보기`,advice:`사용 가이드`,places:`레이어`,details:`속성`,page:`캔버스`,drawing:`캔버스`,log:`콘솔`,toggle:`목록`,subject:`목요일 현장 답사 준비물 안내`,greeting:`김서연 님, 안녕하세요.`,p1:`다음 주 현장 답사 일정을 안내해 드립니다.`,p2:`오전 10시에 1층 안내 데스크 앞에서 모입니다. 비가 와도 예정대로 진행하니 걷기 편한 신발을 신고 오시기 바랍니다.`,p3:`점심 식사는 현장에서 제공됩니다. 못 드시는 음식이 있으면 화요일까지 알려 주세요.`,closing:`정우진 드림`,from1:`정우진`,from2:`이수빈`,from3:`한동현`,from4:`최유진`,subject2:`청구지 주소 변경 안내`,subject3:`월요일 회의록 공유`,subject4:`다음 달 근무 일정표`,doText:`목록과 상세 보기처럼 읽거나 작업하면서 영역 너비를 직접 조절할 필요가 있을 때 크기 조절 패널을 사용하세요.`,doRail:`각 메뉴를 아이콘만으로 구분할 수 있을 때만 아이콘 레일로 접히게 구성하세요.`,dontRail:`메일함이나 파일 목록처럼 행 모양이 모두 같은 리스트에는 아이콘 레일 대신 패널이 완전히 접히도록 설정하세요.`,dontText:`콘텐츠가 깨지지 않도록 항상 최소 너비를 지정하세요.`},code:{"side-by-side":`import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 280 }}>
      <ResizablePanel
        defaultSize="28%"
        minSize={128}
        maxSize={360}
        style={{ padding: "var(--space-6)" }}
      >
        <List>
          <ListItem>
            <ListRow selected>
              <ListText
                lines={1}
                title="주말 강릉 여행"
                description="오전 9시 KTX, 항구 근처 숙소"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                lines={1}
                title="어머니 생신 선물"
                description="양산 겸용 우산이나 지난번에 말씀하신 다기 세트"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                lines={1}
                title="도서관 반납할 책"
                description="금요일까지 세 권 모두 반납"
              />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>주말 강릉 여행</h3>
        <p style={{ margin: 0 }}>
          토요일 오전 9시 KTX를 타고 가서 숙소에 짐부터 맡기기. 점심으로
          장칼국수 먹고 해변 산책로 따라 걷기. 일요일에는 늦잠 자고 바다 보면서
          커피 마시다 오기. 비 오면 박물관 들르기.
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"folding-to-icons":`import {
  CalendarDays,
  ChartNoAxesColumn,
  FolderClosed,
  Inbox,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHeader,
} from "./ui/resizable";
import { Tooltip } from "./ui/tooltip";

export function FoldingToIcons() {
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState("수신함");
  const places = [
    {
      name: "수신함",
      icon: Inbox,
      count: 12,
      note: "안 읽은 메시지 12개. 최유진 님이 납품 일정을 문의했습니다.",
    },
    {
      name: "일정",
      icon: CalendarDays,
      note: "오늘 오전 11시 주간 회의, 오후 3시 시제품 검수.",
    },
    {
      name: "고객 의견",
      icon: MessageSquareText,
      count: 3,
      note: "새 응답 3건, 모두 손잡이 그립감이 좋아졌다는 반응입니다.",
    },
    {
      name: "파일",
      icon: FolderClosed,
      note: "어젯밤 한동현 님이 봄 카탈로그 초안을 검토했습니다.",
    },
  ];
  const team = [
    {
      name: "구성원",
      icon: UsersRound,
      note: "7명 근무 중. 이수빈 님은 오늘 연차입니다.",
    },
    {
      name: "보고서",
      icon: ChartNoAxesColumn,
      note: "11월 정산 완료. 12월 보고서는 다음 주 금요일 마감입니다.",
    },
  ];
  const row = ({ name, icon, count }: (typeof places)[number]) => (
    <ListItem key={name}>
      <Tooltip label={name} side="inline-end" disabled={!folded}>
        <ListRow selected={name === place} onClick={() => setPlace(name)}>
          <Icon icon={icon} />
          <ListText title={name} count={count} />
        </ListRow>
      </Tooltip>
    </ListItem>
  );
  return (
    <ResizablePanelGroup style={{ height: 420 }}>
      <ResizablePanel
        collapsible
        // An icon of 16 px, 12 px beside it in the row and 8 px beside the row, on both sides.
        collapsedSize={56}
        defaultSize={232}
        minSize={176}
        maxSize={320}
        collapsed={folded}
        onCollapsedChange={setFolded}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <ResizablePanelHeader
          action={
            <IconButton
              label={folded ? "사이드바 펼치기" : "사이드바 접기"}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          나래공방
        </ResizablePanelHeader>
        <nav aria-label="메뉴" style={{ flex: 1, padding: "0 var(--space-4)" }}>
          <List size="compact" highlight>
            {places.map(row)}
            <ListItem>
              <ListLabel>팀</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" highlight>
            <ListItem>
              <Tooltip label="설정" side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title="설정" />
                </ListRow>
              </Tooltip>
            </ListItem>
          </List>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={140}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{place}</h3>
        <p style={{ margin: 0 }}>
          {[...places, ...team].find(({ name }) => name === place)?.note}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"three-panels":`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function ThreePanels() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        레이어
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        캔버스
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        속성
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"one-above-the-other":`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function OneAboveTheOther() {
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        캔버스
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        콘솔
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,collapsing:`import { PanelLeft } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Collapsing() {
  const [width, setWidth] = useState(220);
  return (
    <ResizablePanelGroup style={{ height: 260 }}>
      <ResizablePanel
        collapsible
        defaultSize={220}
        minSize={160}
        maxSize={360}
        size={width}
        onSizeCommitted={setWidth}
        style={{ padding: "var(--space-8)" }}
      >
        레이어
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label="목록"
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,remembered:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Remembered() {
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        캔버스
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        속성
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"list-and-letter":`import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";

export function ListAndLetter() {
  const letters = [
    { face: "yuzu", from: "정우진", subject: "목요일 현장 답사 준비물 안내" },
    { face: "red-bean", from: "이수빈", subject: "청구지 주소 변경 안내" },
    { face: "matcha", from: "한동현", subject: "월요일 회의록 공유" },
    { face: "sesame", from: "최유진", subject: "다음 달 근무 일정표" },
  ];
  const [open, setOpen] = useState("목요일 현장 답사 준비물 안내");
  return (
    <ResizablePanelGroup style={{ height: 440 }}>
      <ResizablePanel defaultSize={280} minSize={200} maxSize={420}>
        <ScrollArea style={{ height: "100%" }}>
          <List
            style={{
              padding: "var(--space-6) 0 var(--space-6) var(--space-6)",
            }}
          >
            {letters.map(({ face, from, subject }) => (
              <ListItem key={subject}>
                <ListRow
                  selected={subject === open}
                  onClick={() => setOpen(subject)}
                >
                  <Avatar name={from} face={face} aria-hidden />
                  <ListText lines={1} title={from} description={subject} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={280}>
        <ScrollArea style={{ height: "100%" }}>
          <article
            style={{
              maxWidth: 560,
              padding: "var(--space-10) var(--space-4) 0 var(--space-12)",
            }}
          >
            <h3 style={{ margin: "0 0 var(--space-8)" }}>{open}</h3>
            <p>김서연 님, 안녕하세요.</p>
            <p>다음 주 현장 답사 일정을 안내해 드립니다.</p>
            <p>
              오전 10시에 1층 안내 데스크 앞에서 모입니다. 비가 와도 예정대로
              진행하니 걷기 편한 신발을 신고 오시기 바랍니다.
            </p>
            <p>
              점심 식사는 현장에서 제공됩니다. 못 드시는 음식이 있으면
              화요일까지 알려 주세요.
            </p>
            <p>정우진 드림</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`}};export{e as default};