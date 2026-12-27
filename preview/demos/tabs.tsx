import {
  Archive,
  FileText,
  Inbox,
  ListChecks,
  Mail,
  MessageSquareText,
  Send,
  StickyNote,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../registry/ui/button";
import { Checkbox } from "../../registry/ui/checkbox";
import { Icon } from "../../registry/ui/icon";
import { ResizableFrame } from "../../registry/ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import {
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "タブ", zh: "标签页", en: "Tabs" },
  group: "inputs",
  order: 15,
};

export const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    basic: "基本",
    basicNote:
      "左右キーでタブを切り替え、Tab キーでパネル内のコンテンツへ進みます。",
    switch: "表示の切り替え",
    withDisabled: "無効なタブ",
    shortNames: "短い名前",
    shortIcons: "アイコンに短縮",
    shortening: "短縮のしかた",
    listShort: "リスト",
    talkShort: "文字",
    scene: "サイドパネル",
    sceneNote:
      "タブに fill を指定するとパネルの幅いっぱいに均等に広がり、端のハンドルをドラッグして変化を確かめられます。",
    info: "会議の情報",
    list: "確認リスト",
    listText: "導入時期、役割分担、既存システムとの連携の3点を確認します。",
    digest: "要点",
    digestText: "来月の導入に向けて、見積もりを2案で提出することになりました。",
    talk: "文字起こし",
    talkText:
      "本日はお時間をいただきありがとうございます。まずは現場で困っている点から伺えますか。",
    memo: "メモ",
    memoText: "次回は開発チームにも声をかける。",
    three: "3件の確認事項があります。",
    later: "要点は会議の終了後に作成されます。",
    tabsRoom: "空きスペースへの適応",
    tabsRoomNote:
      "選択項目への操作ボタンが現れると、右側のタブが自動でアイコン表示に縮まります。",
    selectAll: "すべて選択",
    archive: "アーカイブ",
    remove: "削除",
    mails: "メッセージ",
    inbox: "受信トレイ",
    unread: "未読",
    sent: "送信済み",
    inboxText: "高橋さんから来月のデザインレビューの日程案が届いています。",
    unreadText: "鈴木さんが新しいアイコンセットの試作案を共有しました。",
    sentText: "経理チームへ先月分の交通費精算書を送りました。",
  },
  zh: {
    sizes: "尺寸",
    basic: "基本用法",
    basicNote: "按左右方向键切换标签，按 Tab 键时整排标签只占一次焦点。",
    switch: "切换视图",
    withDisabled: "禁用单个标签",
    shortNames: "短名称",
    shortIcons: "缩短为图标",
    shortening: "何时缩短",
    listShort: "清单",
    talkShort: "记录",
    scene: "侧边面板",
    sceneNote:
      "开启 fill 后标签会均分面板的整个宽度，拖拽边缘的手柄即可查看效果。",
    info: "会议信息",
    list: "确认清单",
    listText: "有三件事要确认：上线时间、团队分工，还有怎么对接现有系统。",
    digest: "要点",
    digestText: "为了赶在下个月上线，会上定下先出两套报价方案。",
    talk: "逐字记录",
    talkText: "一开场就有人提议：“咱们先听听一线同事怎么说。”",
    memo: "备忘",
    memoText: "下次开会记得叫上开发团队。",
    three: "有 3 项需要确认。",
    later: "会后会自动生成要点。",
    tabsRoom: "适应可用空间",
    tabsRoomNote: "当选中项的操作按钮出现时，右侧标签会自动收起为图标。",
    selectAll: "全选",
    archive: "归档",
    remove: "删除",
    mails: "消息",
    inbox: "收件箱",
    unread: "未读",
    sent: "已发送",
    inboxText: "陈默发来了下周设计评审的议程草案。",
    unreadText: "周楠分享了新版配色方案的对比截图。",
    sentText: "已向财务组发送上个月的差旅报销单。",
  },
  en: {
    sizes: "Sizes",
    basic: "Basic",
    basicNote:
      "Press Tab once to focus the tab list, then use the arrow keys to switch tabs.",
    switch: "Switch view",
    withDisabled: "Disabled tab",
    shortNames: "Short names",
    shortIcons: "Shortened to icons",
    shortening: "When names shorten",
    listShort: "List",
    talkShort: "Script",
    scene: "Side panel",
    sceneNote:
      "With fill, the tabs divide the full width of the panel evenly; drag the handle on the edge to see them adjust.",
    info: "About the meeting",
    list: "Checklist",
    listText:
      "Three items to confirm: the launch date, owners for each workstream, and integration with existing tools.",
    digest: "Key points",
    digestText: "We agreed to send two quotes ahead of next month’s launch.",
    talk: "Transcript",
    talkText: "The call opened with: “Let’s hear from actual users first.”",
    memo: "Notes",
    memoText: "Loop in engineering for the next sync.",
    three: "Three items to confirm before launch.",
    later: "Key points appear after the meeting.",
    tabsRoom: "Adapting to available space",
    tabsRoomNote:
      "When actions for the selected items appear, the tabs collapse into icons on their own.",
    selectAll: "Select all",
    archive: "Archive",
    remove: "Delete",
    mails: "Messages",
    inbox: "Inbox",
    unread: "Unread",
    sent: "Sent",
    inboxText: "Maya sent over the agenda for Tuesday’s design review.",
    unreadText: "Devon shared updated mockups for the billing settings page.",
    sentText: "You sent October’s travel receipts to the finance team.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label={t.switch} widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          {t.list}
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          {t.digest}
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          {t.talk}
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          {t.memo}
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">{t.listText}</TabsPanel>
      <TabsPanel value="digest">{t.digestText}</TabsPanel>
      <TabsPanel value="talk">{t.talkText}</TabsPanel>
      <TabsPanel value="memo">{t.memoText}</TabsPanel>
    </Tabs>
  );
}

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="list">
      <TabsList label={t.switch} size={size}>
        <TabsTab value="list">{t.list}</TabsTab>
        <TabsTab value="digest">{t.digest}</TabsTab>
      </TabsList>
    </Tabs>
  );
}

function Sizes() {
  return (
    <Variants by="size" wide>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </Variants>
  );
}

function ShortNames() {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label={t.switch} shorten="all" widths="own">
        <TabsTab value="list" short={t.listShort}>
          {t.list}
        </TabsTab>
        <TabsTab value="digest">{t.digest}</TabsTab>
        <TabsTab value="talk" short={t.talkShort}>
          {t.talk}
        </TabsTab>
        <TabsTab value="memo">{t.memo}</TabsTab>
      </TabsList>
      <TabsPanel value="list">{t.listText}</TabsPanel>
      <TabsPanel value="digest">{t.digestText}</TabsPanel>
      <TabsPanel value="talk">{t.talkText}</TabsPanel>
      <TabsPanel value="memo">{t.memoText}</TabsPanel>
    </Tabs>
  );
}

function ShortIcons() {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label={t.switch} shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          {t.list}
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          {t.digest}
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          {t.talk}
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          {t.memo}
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">{t.listText}</TabsPanel>
      <TabsPanel value="digest">{t.digestText}</TabsPanel>
      <TabsPanel value="talk">{t.talkText}</TabsPanel>
      <TabsPanel value="memo">{t.memoText}</TabsPanel>
    </Tabs>
  );
}

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label={t.switch} shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          {t.list}
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          {t.digest}
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          {t.talk}
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          {t.memo}
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <Variants by="shorten" wide>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </Variants>
    </ResizableFrame>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label={t.switch} size="compact" widths="own">
        <TabsTab value="list">{t.list}</TabsTab>
        <TabsTab value="digest">{t.digest}</TabsTab>
        <TabsTab value="talk" disabled>
          {t.talk}
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">{t.three}</TabsPanel>
      <TabsPanel value="digest">{t.later}</TabsPanel>
    </Tabs>
  );
}

function BesideActions() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(false);
  return (
    <ResizableFrame
      defaultSize={{ width: 372 }}
      minSize={{ width: 260 }}
      style={{ padding: "var(--space-8)" }}
    >
      <Tabs defaultValue="inbox">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Checkbox
            aria-label={t.selectAll}
            checked={chosen}
            onCheckedChange={setChosen}
          />
          <div
            inert={!chosen}
            style={{
              display: "grid",
              flex: "none",
              gridTemplateColumns: chosen ? "minmax(0, 1fr)" : "minmax(0, 0fr)",
              marginInlineEnd: "auto",
              opacity: chosen ? 1 : 0,
              transition:
                "grid-template-columns var(--duration-screen) var(--ease-in-out), opacity var(--fade-in)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--group-gap)",
                overflow: "clip",
                overflowClipMargin: 4,
              }}
            >
              <IconButton label={t.archive}>
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label={t.remove}>
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label={t.mails} shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              {t.inbox}
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              {t.unread}
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              {t.sent}
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">{t.inboxText}</TabsPanel>
        <TabsPanel value="unread">{t.unreadText}</TabsPanel>
        <TabsPanel value="sent">{t.sentText}</TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}

function SidePanel() {
  const t = useTexts(texts);
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label={t.info} fill widths="own" shorten="auto">
          <TabsTab value="list" short={ListChecks}>
            {t.list}
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            {t.digest}
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            {t.talk}
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            {t.memo}
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">{t.listText}</TabsPanel>
        <TabsPanel value="digest">{t.digestText}</TabsPanel>
        <TabsPanel value="talk">{t.talkText}</TabsPanel>
        <TabsPanel value="memo">{t.memoText}</TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}

export default function TabsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.shortNames} of={ShortNames} />
      <Example title={t.shortIcons} of={ShortIcons} />
      <Example title={t.tabsRoom} note={t.tabsRoomNote} of={BesideActions} />
      <Example title={t.shortening} of={Shortening} />
      <Example title={t.withDisabled} of={Disabled} />
      <Example title={t.scene} note={t.sceneNote} of={SidePanel} />
    </Examples>
  );
}
