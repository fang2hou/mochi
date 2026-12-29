import {
  Archive,
  Calendar,
  CircleUserRound,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  Star,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarEmpty,
  SidebarInset,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "サイドバー", zh: "侧边栏", en: "Sidebar" },
  group: "navigation",
};

export const texts = defineTexts({
  ja: {
    described: "説明文付きの項目",
    wrapped: "行末の要素を折り返す長い名前",
    wrappedNote:
      "trailingWraps prop を指定すると、横に余白がないとき行末の要素は消えずに名前の下へ折り返されます。",
    membersFor: "メンバーを招待して権限を設定",
    archiveFor: "1年以上開かれていないメモ",
    settingsFor: "表示名と言語と通知の管理",
    basic: "基本",
    basicNote: "current を指定した項目が選択状態になります。",
    grouped: "グループ分け",
    counted: "件数付き",
    framed: "ヘッダーとフッター",
    searched: "検索付き",
    narrowNote:
      "画面幅が breakpoint 未満になるとドロワーに切り替わり、項目を選ぶと自動で閉じます。",
    hiding: "折りたたみとリサイズ",
    hidingNote:
      "collapsible で開閉と端ホバー時の一時表示ができ、resizable で幅をドラッグ変更できます。",
    whole: "アプリ全体のレイアウト",
    wholeNote:
      "900px 未満でドロワーになり、storageKey で幅と開閉の状態を保存します。",
    narrow: "モバイル表示",
    navigation: "ページ一覧",
    notes: "ノート",
    search: "ページを検索",
    none: "見つかりませんでした",
    person: "佐藤 美咲",
    page: "選んだページの内容がここに表示されます。",
    mine: "個人",
    team: "チーム",
    more: "その他",
    inbox: "受信箱",
    today: "今日の予定",
    drafts: "下書き",
    starred: "スター付き",
    minutes: "議事録",
    members: "メンバー",
    archive: "アーカイブ",
    settings: "設定",
    nested: "階層化されたページ",
    nestedNote:
      "現在のページを含む階層は最初から展開され、親の行自体もページにする場合は href を渡します。",
    docs: "ドキュメント",
    start: "はじめに",
    install: "インストール",
    theming: "テーマ設定",
    colors: "カラー",
    light: "ライトモード",
    dark: "ダークモード",
    fonts: "フォント",
    changelog: "更新履歴",
  },
  zh: {
    described: "带说明的双行列表",
    wrapped: "长名称与换行尾部",
    wrappedNote:
      "开启 trailingWraps 属性后，空间不足时行尾内容会移到名称下方，不会被裁切隐藏。",
    membersFor: "邀请成员并分配角色权限",
    archiveFor: "一年以上未打开的旧笔记",
    settingsFor: "名称、语言与通知偏好",
    basic: "基本用法",
    basicNote: "给当前项加上 current 属性，选中背景会自动滑动到位。",
    grouped: "分组",
    counted: "带数量",
    framed: "头部与底部固定区",
    searched: "带搜索",
    narrowNote:
      "宽度小于 breakpoint 时自动变成抽屉，点选菜单项后收起，焦点回到触发按钮。",
    hiding: "收起与拖拽调宽",
    hidingNote:
      "加上 collapsible 可收起侧边栏，鼠标移到边缘会浮出预览；加上 resizable 可拖拽边缘调整宽度。",
    whole: "完整应用布局",
    wholeNote:
      "宽度小于 900 px 时自动变成抽屉；设置 storageKey 可记住宽度和收起状态。",
    narrow: "窄屏",
    navigation: "笔记导航",
    notes: "笔记",
    search: "快速查找",
    none: "没有匹配项",
    person: "林晓雯",
    page: "选中页面的内容会显示在这里。",
    mine: "我的",
    team: "团队",
    more: "其他",
    inbox: "收件箱",
    today: "今日待办",
    drafts: "草稿",
    starred: "已加星标",
    minutes: "会议纪要",
    members: "成员",
    archive: "归档",
    settings: "设置",
    nested: "多级页面",
    nestedNote: "包含当前页面的分组默认展开，若该行本身也是页面可传入 href。",
    docs: "文档",
    start: "快速开始",
    install: "安装",
    theming: "主题定制",
    colors: "颜色",
    light: "浅色模式",
    dark: "深色模式",
    fonts: "字体",
    changelog: "更新日志",
  },
  en: {
    described: "Rows with descriptions",
    wrapped: "Wrapping trailing items on long names",
    wrappedNote:
      "With trailingWraps, trailing content moves below the label when space runs out instead of disappearing.",
    membersFor: "Invite people and set their roles",
    archiveFor: "Notes nobody has opened for a year",
    settingsFor: "Name, language, and notifications",
    basic: "Basic",
    basicNote: "Pass current to mark the active item.",
    grouped: "Groups",
    counted: "With counts",
    framed: "Header and footer",
    searched: "With search",
    narrowNote:
      "Below breakpoint, the sidebar turns into a drawer that closes when a page is selected.",
    hiding: "Collapsible and resizable",
    hidingNote:
      "Pass collapsible to toggle the sidebar from the trigger or Cmd+B, and resizable to let users drag its edge.",
    whole: "App layout",
    wholeNote:
      "Pass storageKey to remember the sidebar’s width and collapsed state across visits.",
    narrow: "Narrow viewport",
    navigation: "Notes",
    notes: "Notes",
    search: "Search pages",
    none: "Nothing found",
    person: "Maya Collins",
    page: "The selected page appears here.",
    mine: "Mine",
    team: "Team",
    more: "More",
    inbox: "Inbox",
    today: "Today",
    drafts: "Drafts",
    starred: "Starred",
    minutes: "Meeting notes",
    members: "Members",
    archive: "Archive",
    settings: "Settings",
    nested: "Nested pages",
    nestedNote:
      "The branch with the current page starts expanded; pass href if the row is a page itself.",
    docs: "Documentation",
    start: "Getting started",
    install: "Installation",
    theming: "Theming",
    colors: "Colors",
    light: "Light mode",
    dark: "Dark mode",
    fonts: "Fonts",
    changelog: "Changelog",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              {t.inbox}
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              {t.today}
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              {t.drafts}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function Groups() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup heading={t.mine}>
            <SidebarItem icon={Inbox} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Star}>{t.starred}</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading={t.team}>
            <SidebarItem icon={FileText}>{t.minutes}</SidebarItem>
            <SidebarItem icon={UsersRound}>{t.members}</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function WithCounts() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              {t.today}
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              {t.starred}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function WithDescriptions() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description={t.membersFor}
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              {t.members}
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description={t.archiveFor}
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              {t.archive}
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description={t.settingsFor}
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              {t.settings}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function LongNames() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation} style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              {t.minutes}
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              {t.changelog}
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              {t.fonts}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function NestedPages() {
  const t = useTexts(texts);
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.docs}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label={t.start}>
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                {t.install}
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label={t.theming}
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label={t.colors}>
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  {t.light}
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  {t.dark}
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                {t.fonts}
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              {t.changelog}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function HeaderAndFooter() {
  const t = useTexts(texts);
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            {t.notes}
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Star}>{t.starred}</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            {t.person}
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}

function WithSearch() {
  const t = useTexts(texts);
  const [word, setWord] = useState("");
  const places = [t.inbox, t.today, t.drafts, t.starred, t.minutes];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation} style={{ height: 260 }}>
        <SidebarSearch label={t.search} value={word} onValueChange={setWord} />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarEmpty>{t.none}</SidebarEmpty>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function Narrow() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>{t.notes}</strong>
      </header>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Star}>{t.starred}</SidebarItem>
            <SidebarItem icon={UsersRound}>{t.members}</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function HideAndWiden() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={160}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label={t.navigation}>
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  {t.inbox}
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  {t.today}
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  {t.starred}
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            {t.page}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppWindow() {
  const t = useTexts(texts);
  const [place, setPlace] = useState(t.today);
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label={t.navigation}>
            <SidebarContent>
              <SidebarGroup heading={t.mine}>
                <SidebarItem icon={Inbox} trailing={12} {...item(t.inbox)} />
                <SidebarItem icon={Calendar} trailing={3} {...item(t.today)} />
                <SidebarItem icon={NotebookPen} {...item(t.drafts)} />
              </SidebarGroup>
              <SidebarGroup heading={t.team}>
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item(t.minutes)}
                />
                <SidebarItem
                  icon={UsersRound}
                  trailing={9}
                  {...item(t.members)}
                />
              </SidebarGroup>
              <SidebarGroup heading={t.more}>
                <SidebarItem icon={Archive} {...item(t.archive)} />
                <SidebarItem icon={Settings} {...item(t.settings)} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            {t.page}
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function SidebarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} ground="desk" of={Basic} />
      <Example title={t.grouped} ground="desk" of={Groups} />
      <Example title={t.counted} ground="desk" of={WithCounts} />
      <Example title={t.described} ground="desk" of={WithDescriptions} />
      <Example
        title={t.wrapped}
        note={t.wrappedNote}
        ground="desk"
        of={LongNames}
      />
      <Example
        title={t.nested}
        note={t.nestedNote}
        ground="desk"
        of={NestedPages}
      />
      <Example title={t.framed} ground="desk" of={HeaderAndFooter} />
      <Example title={t.searched} ground="desk" of={WithSearch} />
      <Example title={t.hiding} note={t.hidingNote} flush of={HideAndWiden} />
      <Example title={t.narrow} note={t.narrowNote} of={Narrow} />
      <Example title={t.whole} note={t.wholeNote} flush of={AppWindow} />
    </Examples>
  );
}
