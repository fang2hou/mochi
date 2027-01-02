var e={texts:{beside:`左右分割`,besideNote:`拖曳分隔線即可調整寬度，連點兩下恢復預設比例。`,trip:`宜蘭週末小旅行`,tripNote:`早上 9:00 火車，住港邊民宿`,tripText:`週六搭早上 9:00 的火車出發，先去民宿放行李。中午在漁港吃海鮮米粉，下午沿著海邊步道散步；週日睡到自然醒再去海邊走走，要是下雨就改逛博物館。`,gift:`媽媽的生日禮物`,giftNote:`輕量摺疊傘，或是她上次提到的茶壺`,books:`要還圖書館的書`,booksNote:`週五前要把 3 本都還掉`,rail:`收合為圖示列`,railNote:`繼續往最小寬度內拖曳時，面板會收合成附帶工具提示的圖示列。`,railFold:`收合側邊欄`,railOpen:`展開側邊欄`,railPlaces:`選單`,railHome:`海灣設計`,settings:`設定`,inbox:`收件匣`,inboxNote:`12 封未讀。最新一封是宇珊詢問交貨日期。`,calendar:`行事曆`,calendarNote:`今天 11:00 週會，15:00 打樣檢討。`,voices:`客戶回饋`,voicesNote:`新增 3 則回覆，都對新款握把的評價很好。`,files:`檔案`,filesNote:`哲維昨晚已審閱完春季型錄初稿。`,railTeam:`團隊`,members:`成員`,membersNote:`7 人在線上，詩涵今天休假。`,reports:`報表`,reportsNote:`11月報表已完成，12月報表下週五截止。`,three:`三欄分割`,threeNote:`拖曳任一分隔線只會改變相鄰兩個面板的大小。`,above:`上下分割`,collapsing:`可收合面板`,collapsingNote:`加上 collapsible 後，拖曳超過 minSize 即可收合面板，也能透過按鈕切換。`,remembered:`記住面板尺寸`,rememberedNote:`傳入 storageKey 可在下次開啟時保留面板比例。`,mail:`列表與內容雙欄檢視`,advice:`設計準則`,places:`圖層`,details:`詳細資訊`,page:`畫布`,drawing:`畫布`,log:`主控台`,toggle:`列表`,subject:`週四場勘攜帶物品`,greeting:`雅筑你好：`,p1:`下週現地場勘的安排如下。`,p2:`我們早上 10:00 在一樓大廳集合，當天不論晴雨都會照常進行，建議穿著好走的鞋子。`,p3:`中午會準備便當，若有素食或飲食禁忌，請在週二前告訴我。`,closing:`吳承翰`,from1:`吳承翰`,from2:`黃詩涵`,from3:`張哲維`,from4:`鄭宇珊`,subject2:`發票寄送地址更新`,subject3:`週一會議記錄`,subject4:`下個月排班表`,doText:`在列表搭配詳細內容等需要邊讀邊調整版面的場景使用可調大小面板。`,doRail:`僅在每個目的地都有明確易辨識的圖示時，才將面板收合為圖示列。`,dontRail:`信件或檔案等同質列表請直接完全收合，不要收合為圖示列。`,dontText:`務必設定最小寬度，確保面板內的文字保持可讀。`},code:{"side-by-side":`import { List, ListItem, ListRow, ListText } from "./ui/list";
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
                title="宜蘭週末小旅行"
                description="早上 9:00 火車，住港邊民宿"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                lines={1}
                title="媽媽的生日禮物"
                description="輕量摺疊傘，或是她上次提到的茶壺"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                lines={1}
                title="要還圖書館的書"
                description="週五前要把 3 本都還掉"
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
        <h3 style={{ margin: "0 0 var(--space-4)" }}>宜蘭週末小旅行</h3>
        <p style={{ margin: 0 }}>
          週六搭早上 9:00
          的火車出發，先去民宿放行李。中午在漁港吃海鮮米粉，下午沿著海邊步道散步；週日睡到自然醒再去海邊走走，要是下雨就改逛博物館。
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
  const [place, setPlace] = useState("收件匣");
  const places = [
    {
      name: "收件匣",
      icon: Inbox,
      count: 12,
      note: "12 封未讀。最新一封是宇珊詢問交貨日期。",
    },
    {
      name: "行事曆",
      icon: CalendarDays,
      note: "今天 11:00 週會，15:00 打樣檢討。",
    },
    {
      name: "客戶回饋",
      icon: MessageSquareText,
      count: 3,
      note: "新增 3 則回覆，都對新款握把的評價很好。",
    },
    {
      name: "檔案",
      icon: FolderClosed,
      note: "哲維昨晚已審閱完春季型錄初稿。",
    },
  ];
  const team = [
    { name: "成員", icon: UsersRound, note: "7 人在線上，詩涵今天休假。" },
    {
      name: "報表",
      icon: ChartNoAxesColumn,
      note: "11月報表已完成，12月報表下週五截止。",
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
              label={folded ? "展開側邊欄" : "收合側邊欄"}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          海灣設計
        </ResizablePanelHeader>
        <nav aria-label="選單" style={{ flex: 1, padding: "0 var(--space-4)" }}>
          <List size="compact" highlight>
            {places.map(row)}
            <ListItem>
              <ListLabel>團隊</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" highlight>
            <ListItem>
              <Tooltip label="設定" side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title="設定" />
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
        圖層
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        畫布
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        詳細資訊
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
        畫布
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        主控台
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
        圖層
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label="列表"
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
        畫布
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        詳細資訊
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
    { face: "yuzu", from: "吳承翰", subject: "週四場勘攜帶物品" },
    { face: "red-bean", from: "黃詩涵", subject: "發票寄送地址更新" },
    { face: "matcha", from: "張哲維", subject: "週一會議記錄" },
    { face: "sesame", from: "鄭宇珊", subject: "下個月排班表" },
  ];
  const [open, setOpen] = useState("週四場勘攜帶物品");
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
            <p>雅筑你好：</p>
            <p>下週現地場勘的安排如下。</p>
            <p>
              我們早上 10:00
              在一樓大廳集合，當天不論晴雨都會照常進行，建議穿著好走的鞋子。
            </p>
            <p>中午會準備便當，若有素食或飲食禁忌，請在週二前告訴我。</p>
            <p>吳承翰</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`}};export{e as default};