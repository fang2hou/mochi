import {
  CalendarDays,
  ChartNoAxesColumn,
  FileText,
  FolderClosed,
  Inbox,
  type LucideIcon,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHeader,
} from "../../registry/ui/resizable";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Tooltip } from "../../registry/ui/tooltip";
import {
  Advice,
  type DemoMeta,
  defineTexts,
  DemoDo,
  DemoDont,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "リサイズパネル", zh: "分割面板", en: "Resizable panels" },
  group: "layout",
};

export const texts = defineTexts({
  ja: {
    beside: "左右に分割",
    besideNote:
      "ハンドルをドラッグして幅を変更でき、ダブルクリックで元の幅に戻ります。",
    trip: "週末の箱根旅行",
    tripNote: "10時の特急、宿は駅から歩いて5分",
    tripText:
      "土曜は10時の特急で出発。お昼は湯本でそばを食べて、午後は美術館へ。宿の夕食は6時半から。日曜は晴れたら芦ノ湖まで足をのばし、雨なら温泉でのんびり。",
    gift: "母の誕生日プレゼント",
    giftNote: "軽い日傘か、前にほしがっていた急須",
    books: "図書館に返す本",
    booksNote: "3冊とも金曜まで",
    rail: "アイコン表示に折りたたむ",
    railNote:
      "minSize よりさらに狭めると collapsedSize まで縮み、アイコンだけの表示になります。",
    railFold: "メニューを折りたたむ",
    railOpen: "メニューを展開する",
    railPlaces: "メニュー",
    railHome: "みなと工房",
    settings: "設定",
    inbox: "受信箱",
    inboxNote:
      "未読が12件あります。いちばん新しいのは、伊藤さんからの納品日の相談です。",
    calendar: "予定",
    calendarNote: "今日は11時に打ち合わせ、15時に試作品の確認があります。",
    voices: "お客様からの声",
    voicesNote:
      "新しい声が3件届いています。取っ手が持ちやすくなった、とのことです。",
    files: "資料",
    filesNote: "春のカタログの下書きを、昨日の夕方に田中さんが直しました。",
    railTeam: "チーム",
    members: "メンバー",
    membersNote: "7人のうち、今日は鈴木さんがお休みです。",
    reports: "月次報告",
    reportsNote: "11月分ができました。12月分は来週の金曜日にまとめます。",
    three: "3パネル",
    threeNote: "ドラッグしたハンドルの両側だけが変わります。",
    above: "上下に分割",
    collapsing: "完全に閉じる",
    collapsingNote:
      "minSize を超えてドラッグすると閉じます。ハンドルを引くかボタンで再び開けます。",
    remembered: "パネル幅の保存",
    rememberedNote: "storageKey を指定すると、次回も同じ幅で表示されます。",
    mail: "メール一覧とプレビュー",
    advice: "良い例と避けたい例",
    places: "場所",
    details: "詳細",
    page: "本文",
    drawing: "図面",
    log: "記録",
    toggle: "一覧",
    subject: "見学会の持ち物について",
    greeting: "佐藤様",
    p1: "いつもお世話になっております。来週の見学会について、当日の流れをお送りします。",
    p2: "集合は10時、正面玄関の受付前です。歩きやすい靴でお越しください。雨の場合も予定どおり行います。",
    p3: "昼食はこちらで用意します。食べられないものがありましたら、木曜日までにお知らせください。",
    closing: "高橋 直人",
    from1: "高橋 直人",
    from2: "鈴木 彩",
    from3: "田中 健",
    from4: "伊藤 真理",
    subject2: "請求書の宛名の変更",
    subject3: "議事録を共有します",
    subject4: "来月の勤務表",
    doText: "一覧と本文のように、人によって見やすい幅が違う画面で使います。",
    doRail:
      "項目が少なくアイコンだけで見分けられる場合は、アイコン幅まで折りたたみます。",
    dontRail: "同じアイコンが並ぶ一覧はアイコンだけ残さず、完全に閉じます。",
    dontText:
      "minSize を省略しないでください。文字が読めない幅まで狭くできてしまいます。",
  },
  zh: {
    beside: "水平分割",
    besideNote: "拖拽分割线调整宽度，双击恢复初始宽度。",
    trip: "周末去杭州",
    tripNote: "周六九点的高铁，酒店就在西湖边",
    tripText:
      "周六九点的高铁，到了先把行李放酒店。中午吃片儿川，下午沿着西湖慢慢走，傍晚去断桥看日落。周日去龙井村喝茶，四点前到车站就行。要是下雨，就改去博物馆。",
    gift: "给妈妈挑生日礼物",
    giftNote: "轻一点的遮阳伞，或者她念叨过的那把茶壶",
    books: "该还图书馆的书",
    booksNote: "三本，周五到期",
    rail: "收起为图标栏",
    railNote: "继续拖窄会收起为一列图标，悬停时通过文字提示显示名称。",
    railFold: "收起菜单",
    railOpen: "展开菜单",
    railPlaces: "菜单",
    railHome: "南山工作室",
    settings: "设置",
    inbox: "收件箱",
    inboxNote: "有 12 封未读，最新一封是赵佳宁来问交货日期的。",
    calendar: "日程",
    calendarNote: "今天上午十一点开会，下午三点看样品。",
    voices: "客户反馈与建议",
    voicesNote: "新收到 3 条，都说这次的把手握着更顺手了。",
    files: "文件",
    filesNote: "春季画册的初稿，李明昨天傍晚改过一版。",
    railTeam: "团队",
    members: "成员",
    membersNote: "一共七个人，王雨桐今天休假。",
    reports: "月度报告",
    reportsNote: "十一月的已经写好，十二月的下周五前整理出来。",
    three: "三个面板",
    threeNote: "拖动分割线时，只调整它左右两侧面板的宽度。",
    above: "垂直分割",
    collapsing: "完全收起面板",
    collapsingNote: "拖过最小宽度后会自动完全收起，往回拖或点按钮可重新展开。",
    remembered: "记住面板宽度",
    rememberedNote: "加上 storageKey，下次打开时宽度不变。",
    mail: "邮件列表与正文",
    advice: "使用建议",
    places: "位置",
    details: "详情",
    page: "正文",
    drawing: "图纸",
    log: "记录",
    toggle: "列表",
    subject: "参观当天的注意事项",
    greeting: "林女士：",
    p1: "您好！下周参观活动的当天安排发给您。",
    p2: "上午十点在正门前台集合，请穿方便走路的鞋。如遇下雨，活动照常进行。",
    p3: "午餐由我们准备。如有忌口，请在周四之前告诉我们。",
    closing: "陈志远",
    from1: "陈志远",
    from2: "王雨桐",
    from3: "李明",
    from4: "赵佳宁",
    subject2: "发票抬头变更",
    subject3: "会议纪要已共享",
    subject4: "下个月的排班表",
    doText: "适合邮件列表与正文这类需要用户调整宽度的分栏布局。",
    doRail: "只有入口较少、图标易于辨认时，才适合收起为图标栏。",
    dontRail:
      "消息、文件这类每行图标相同的列表，收起时直接隐藏，不要保留图标栏。",
    dontText: "需要设置 minSize，避免面板拖得过窄而无法阅读。",
  },
  en: {
    beside: "Horizontal",
    besideNote:
      "Drag the resize handle to adjust width, or double-click to reset.",
    trip: "Weekend on the coast",
    tripNote: "9:00 AM train, inn by the harbor",
    tripText:
      "We’ll catch the 9:00 AM train on Saturday and drop our bags at the inn. Clam chowder on the pier, then the long walk along the bluffs. On Sunday we’ll sleep in and look for shells. If it rains, there’s the maritime museum.",
    gift: "Gift for Mom",
    giftNote: "Compact umbrella, or the teapot she keeps mentioning",
    books: "Library books to return",
    booksNote: "All three by Friday",
    rail: "Collapsing to icons",
    railNote:
      "Dragging well below the minimum width collapses the panel to icons with tooltips.",
    railFold: "Collapse sidebar",
    railOpen: "Expand sidebar",
    railPlaces: "Menu",
    railHome: "Harbor",
    settings: "Settings",
    inbox: "Inbox",
    inboxNote: "12 unread. Latest from Elena asking about the delivery date.",
    calendar: "Calendar",
    calendarNote: "Meeting at 11:00 AM today, sample review at 3:00 PM.",
    voices: "Client feedback",
    voicesNote: "Three new responses, all positive about the new handle.",
    files: "Files",
    filesNote: "Tom reviewed the spring catalog draft last night.",
    railTeam: "Team",
    members: "People",
    membersNote: "Seven active. Priya is out today.",
    reports: "Reports",
    reportsNote: "November is done. December is due next Friday.",
    three: "Three panels",
    threeNote: "Dragging a resize handle resizes only the two adjacent panels.",
    above: "Vertical",
    collapsing: "Collapsible panel",
    collapsingNote:
      "Pass collapsible so dragging well past minSize collapses the panel, or toggle it with a button.",
    remembered: "Persisted layout",
    rememberedNote: "Pass storageKey to save panel sizes across visits.",
    mail: "List-detail layout",
    advice: "Guidelines",
    places: "Layers",
    details: "Details",
    page: "Canvas",
    drawing: "Canvas",
    log: "Console",
    toggle: "List",
    subject: "What to bring on Thursday",
    greeting: "Hi Maya,",
    p1: "Here’s the plan for next week’s site visit.",
    p2: "We’ll meet at 10:00 AM at reception. Please wear comfortable walking shoes—we’ll go ahead rain or shine.",
    p3: "Lunch is provided. Let me know by Tuesday if you have any dietary restrictions.",
    closing: "Daniel Reed",
    from1: "Daniel Reed",
    from2: "Priya Shah",
    from3: "Tom Becker",
    from4: "Elena Rossi",
    subject2: "Updated billing address",
    subject3: "Monday’s meeting notes",
    subject4: "Next month’s schedule",
    doText:
      "Use resizable panels when people benefit from adjusting widths as they read or work, like in a list-detail view.",
    doRail:
      "Collapse to an icon rail only when every destination has its own recognizable icon.",
    dontRail:
      "Don’t use an icon rail for uniform lists like emails or files. Collapse the panel completely instead.",
    dontText: "Always set a minimum width so content stays readable.",
  },
});

function SideBySide() {
  const t = useTexts(texts);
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
              <ListText lines={1} title={t.trip} description={t.tripNote} />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText lines={1} title={t.gift} description={t.giftNote} />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText lines={1} title={t.books} description={t.booksNote} />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{t.trip}</h3>
        <p style={{ margin: 0 }}>{t.tripText}</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function FoldingToIcons() {
  const t = useTexts(texts);
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState(t.inbox);
  const places = [
    { name: t.inbox, icon: Inbox, count: 12, note: t.inboxNote },
    { name: t.calendar, icon: CalendarDays, note: t.calendarNote },
    {
      name: t.voices,
      icon: MessageSquareText,
      count: 3,
      note: t.voicesNote,
    },
    { name: t.files, icon: FolderClosed, note: t.filesNote },
  ];
  const team = [
    { name: t.members, icon: UsersRound, note: t.membersNote },
    { name: t.reports, icon: ChartNoAxesColumn, note: t.reportsNote },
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
              label={folded ? t.railOpen : t.railFold}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          {t.railHome}
        </ResizablePanelHeader>
        <nav
          aria-label={t.railPlaces}
          style={{ flex: 1, padding: "0 var(--space-4)" }}
        >
          <List size="compact" highlight>
            {places.map(row)}
            <ListItem>
              <ListLabel>{t.railTeam}</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" highlight>
            <ListItem>
              <Tooltip label={t.settings} side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title={t.settings} />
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
}

function ThreePanels() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        {t.places}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        {t.page}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        {t.details}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function OneAboveTheOther() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        {t.drawing}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        {t.log}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Collapsing() {
  const t = useTexts(texts);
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
        {t.places}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label={t.toggle}
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Remembered() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        {t.page}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        {t.details}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function ListAndLetter() {
  const t = useTexts(texts);
  const letters = [
    { face: "yuzu", from: t.from1, subject: t.subject },
    { face: "red-bean", from: t.from2, subject: t.subject2 },
    { face: "matcha", from: t.from3, subject: t.subject3 },
    { face: "sesame", from: t.from4, subject: t.subject4 },
  ];
  const [open, setOpen] = useState(t.subject);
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
            <p>{t.greeting}</p>
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
            <p>{t.closing}</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Beside({ least }: { readonly least: number }) {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup style={{ height: 160 }}>
      <ResizablePanel
        defaultSize={least === 0 ? 44 : 132}
        minSize={least}
        style={{ padding: "var(--space-6)" }}
      >
        <List
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "var(--space-4)",
          }}
        >
          <ListItem>
            <ListText lines={1} title={t.from1} description={t.subject} />
          </ListItem>
          <ListItem>
            <ListText lines={1} title={t.from2} description={t.subject2} />
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={least}
        style={{ padding: "var(--space-6) var(--space-8)" }}
      >
        {t.p1}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Rail({ icons }: { readonly icons: readonly LucideIcon[] }) {
  const t = useTexts(texts);
  const names = [t.inbox, t.calendar, t.files];
  return (
    <ResizablePanelGroup style={{ height: 160 }}>
      <ResizablePanel
        collapsible
        collapsedSize={56}
        defaultSize={56}
        minSize={120}
        style={{ padding: "var(--space-4)" }}
      >
        <List size="compact">
          {icons.map((icon, index) => (
            <ListItem key={names[index]}>
              <ListRow>
                <Icon icon={icon} />
                <ListText title={names[index]} />
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={80}
        style={{ padding: "var(--space-6) var(--space-8)" }}
      >
        {t.calendarNote}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export default function ResizableDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.beside} note={t.besideNote} flush of={SideBySide} />
      <Example title={t.rail} note={t.railNote} flush of={FoldingToIcons} />
      <Example title={t.three} note={t.threeNote} flush of={ThreePanels} />
      <Example title={t.above} flush of={OneAboveTheOther} />
      <Example
        title={t.collapsing}
        note={t.collapsingNote}
        flush
        of={Collapsing}
      />
      <Example
        title={t.remembered}
        note={t.rememberedNote}
        flush
        of={Remembered}
      />
      <Example title={t.mail} flush of={ListAndLetter} />
      <Advice title={t.advice}>
        <DemoDo note={t.doText}>
          <Beside least={120} />
        </DemoDo>
        <DemoDont note={t.dontText}>
          <Beside least={0} />
        </DemoDont>
        <DemoDo note={t.doRail}>
          <Rail icons={[Inbox, CalendarDays, FolderClosed]} />
        </DemoDo>
        <DemoDont note={t.dontRail}>
          <Rail icons={[FileText, FileText, FileText]} />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
