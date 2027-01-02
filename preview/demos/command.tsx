import {
  Calendar,
  CalendarPlus,
  Contrast,
  FileText,
  Moon,
  NotebookPen,
  Sun,
  SunMoon,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPage,
  useRecentCommands,
} from "../../registry/ui/command";
import { Shortcut } from "../../registry/ui/kbd";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コマンドパレット", zh: "命令面板", en: "Command palette" },
  group: "actions",
};

export const texts = defineTexts({
  ja: {
    inline: "インライン表示",
    dialog: "ダイアログ表示",
    dialogNote:
      'hotkey="k" を指定すると、Mac では ⌘K、その他の環境では Ctrl+K で開きます。',
    open: "コマンドパレットを開く",
    pages: "ネストしたページ",
    pagesNote:
      "page を持つ項目はその名前の CommandPage を開き、空の入力欄での Backspace または Escape で戻ります。",
    recent: "最近使った項目",
    recentNote:
      "useRecentCommands は直近に選んだ項目をブラウザーの指定キーに保存します。",
    async: "サーバー検索",
    asyncNote:
      "shouldFilter={false} ではサーバーの検索結果をそのまま表示し、loading でスケルトンを表示します。",
    keywords: "別名での検索",
    keywordsNote:
      "keywords も検索対象になり、大文字と小文字、アクセント記号、全角と半角、ひらがなとカタカナを区別せず、入力途中のハングルにも一致します。",
    goTo: "移動",
    calendar: "カレンダー",
    members: "メンバー",
    invoices: "請求書",
    create: "新規作成",
    note: "新しいメモ",
    event: "新しい予定",
    invite: "メンバーを招待",
    settings: "設定",
    theme: "外観を変更",
    light: "ライト",
    dark: "ダーク",
    auto: "システム設定に従う",
    assign: "担当者を設定",
    people: ["佐藤 美咲", "鈴木 健太", "高橋 結衣"],
    recentGroup: "最近",
    all: "すべてのコマンド",
    searchCustomers: "取引先を検索",
    customers: [
      "青葉フーズ",
      "みなと印刷",
      "さくらクリニック",
      "白川トラベル",
      "けやき書房",
      "富士見工機",
    ],
    cities: ["横浜", "神戸", "仙台", "福岡", "札幌", "名古屋"],
    chosen: "最後に実行",
    ran: "サンプルのコマンドを実行しました",
    customer: "選択した取引先",
    none: "まだありません",
    keywordsHint: "たとえば「せいきゅうしょ」",
    keywordsOf: {
      members: ["チーム", "社員", "しゃいん"],
      invoices: ["せいきゅうしょ", "支払い", "しはらい"],
      theme: ["がいかん", "ダークモード", "テーマ"],
      calendar: ["予定", "よてい", "スケジュール"],
    },
  },
  zh: {
    inline: "内联显示",
    dialog: "对话框模式",
    dialogNote: '设置 hotkey="k" 后，Mac 上按 ⌘K，其他系统按 Ctrl+K 即可打开。',
    open: "打开命令面板",
    pages: "嵌套页面",
    pagesNote:
      "带有 page 的项会打开同名的 CommandPage，输入框为空时按 Backspace 或 Escape 可返回上一级。",
    recent: "最近使用",
    recentNote:
      "useRecentCommands 会将最近选择的命令保存在浏览器的指定键名下。",
    async: "服务端搜索",
    asyncNote:
      "设置 shouldFilter={false} 后列表直接展示服务端返回的结果，传入 loading 时显示骨架屏。",
    keywords: "关键词搜索",
    keywordsNote:
      "keywords 中的词也会参与匹配，不区分大小写、重音符号、全角与半角及假名类型，输入中的韩语音节也能实时匹配。",
    goTo: "前往",
    calendar: "日历",
    members: "成员",
    invoices: "账单",
    create: "新建",
    note: "新建笔记",
    event: "新建日程",
    invite: "邀请成员",
    settings: "设置",
    theme: "切换外观",
    light: "浅色",
    dark: "深色",
    auto: "跟随系统",
    assign: "指派给",
    people: ["林晓雯", "陈宇航", "周思远"],
    recentGroup: "最近使用",
    all: "全部命令",
    searchCustomers: "搜索客户",
    customers: [
      "禾木食品",
      "远港印务",
      "青枫口腔",
      "澄水差旅",
      "松岭书店",
      "石桥精密",
    ],
    cities: ["杭州", "宁波", "苏州", "成都", "青岛", "无锡"],
    chosen: "上次执行",
    ran: "示例命令已执行",
    customer: "已选客户",
    none: "暂无记录",
    keywordsHint: "试试“发票”",
    keywordsOf: {
      members: ["人员", "团队", "chengyuan"],
      invoices: ["发票", "付款", "zhangdan"],
      theme: ["深色模式", "主题", "waiguan"],
      calendar: ["日程", "日期", "rili"],
    },
  },
  en: {
    inline: "Inline",
    dialog: "In a dialog",
    dialogNote: 'hotkey="k" opens it with ⌘K on a Mac and Ctrl+K elsewhere.',
    open: "Open command palette",
    pages: "Nested pages",
    pagesNote:
      "An item with page opens the CommandPage of that name, while Backspace in an empty field or Escape goes back.",
    recent: "Recently used",
    recentNote:
      "useRecentCommands stores the latest choices under a key in the browser.",
    async: "Server results",
    asyncNote:
      "With shouldFilter={false} the list shows what the server returned, and loading displays the skeleton.",
    keywords: "Search keywords",
    keywordsNote:
      "keywords are matched too, ignoring letter case, accents, character width and kana script, while matching Korean syllables as they are typed.",
    goTo: "Go to",
    calendar: "Calendar",
    members: "Members",
    invoices: "Invoices",
    create: "Create",
    note: "New note",
    event: "New event",
    invite: "Invite member",
    settings: "Settings",
    theme: "Change appearance",
    light: "Light",
    dark: "Dark",
    auto: "System",
    assign: "Assign to",
    people: ["Emma Clark", "Daniel Reed", "Sofia Turner"],
    recentGroup: "Recent",
    all: "All commands",
    searchCustomers: "Search customers",
    customers: [
      "Northfield Foods",
      "Harbor Print",
      "Maple Clinic",
      "Brightwater Travel",
      "Oakridge Books",
      "Stonebridge Tools",
    ],
    cities: ["Seattle", "Austin", "Denver", "Portland", "Boston", "Madison"],
    chosen: "Last run",
    ran: "The sample command ran",
    customer: "Selected customer",
    none: "Nothing yet",
    keywordsHint: "Try “billing”",
    keywordsOf: {
      members: ["people", "team", "staff"],
      invoices: ["billing", "payment", "receipt"],
      theme: ["dark mode", "color", "theme"],
      calendar: ["schedule", "date", "events"],
    },
  },
});

function Palette() {
  const t = useTexts(texts);
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const run = (title: string) => toast.add({ title, description: t.ran });
  return (
    <>
      <Button
        tone="secondary"
        trailing={<Shortcut keys={["mod", "K"]} />}
        onClick={() => setOpen(true)}
      >
        {t.open}
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} hotkey="k">
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading={t.goTo}>
              <CommandItem icon={Calendar} onSelect={() => run(t.calendar)}>
                {t.calendar}
              </CommandItem>
              <CommandItem icon={Users} onSelect={() => run(t.members)}>
                {t.members}
              </CommandItem>
              <CommandItem icon={FileText} onSelect={() => run(t.invoices)}>
                {t.invoices}
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading={t.create}>
              <CommandItem icon={NotebookPen} onSelect={() => run(t.note)}>
                {t.note}
              </CommandItem>
              <CommandItem icon={CalendarPlus} onSelect={() => run(t.event)}>
                {t.event}
              </CommandItem>
              <CommandItem icon={UserPlus} onSelect={() => run(t.invite)}>
                {t.invite}
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

function InDialog() {
  return (
    <ToastProvider>
      <Palette />
    </ToastProvider>
  );
}

function Inline() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(t.none);
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading={t.goTo}>
            <CommandItem
              icon={Calendar}
              shortcut={["G", "C"]}
              onSelect={() => setChosen(t.calendar)}
            >
              {t.calendar}
            </CommandItem>
            <CommandItem
              icon={Users}
              shortcut={["G", "M"]}
              onSelect={() => setChosen(t.members)}
            >
              {t.members}
            </CommandItem>
            <CommandItem
              icon={FileText}
              shortcut={["G", "I"]}
              onSelect={() => setChosen(t.invoices)}
            >
              {t.invoices}
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading={t.create}>
            <CommandItem
              icon={NotebookPen}
              shortcut={["mod", "J"]}
              onSelect={() => setChosen(t.note)}
            >
              {t.note}
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              shortcut={["mod", "E"]}
              onSelect={() => setChosen(t.event)}
            >
              {t.event}
            </CommandItem>
            <CommandItem icon={UserPlus} onSelect={() => setChosen(t.invite)}>
              {t.invite}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        {t.chosen}: {chosen}
      </p>
    </div>
  );
}

function NestedPages() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(t.none);
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading={t.settings}>
            <CommandItem icon={Contrast} page="theme">
              {t.theme}
            </CommandItem>
            <CommandItem icon={UserRound} page="assign">
              {t.assign}
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading={t.create}>
            <CommandItem icon={NotebookPen} onSelect={() => setChosen(t.note)}>
              {t.note}
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              onSelect={() => setChosen(t.event)}
            >
              {t.event}
            </CommandItem>
          </CommandGroup>
          <CommandPage name="theme">
            <CommandItem icon={Sun} onSelect={() => setChosen(t.light)}>
              {t.light}
            </CommandItem>
            <CommandItem icon={Moon} onSelect={() => setChosen(t.dark)}>
              {t.dark}
            </CommandItem>
            <CommandItem icon={SunMoon} onSelect={() => setChosen(t.auto)}>
              {t.auto}
            </CommandItem>
          </CommandPage>
          <CommandPage name="assign">
            {t.people.map((person) => (
              <CommandItem
                key={person}
                icon={UserRound}
                onSelect={() => setChosen(person)}
              >
                {person}
              </CommandItem>
            ))}
          </CommandPage>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        {t.chosen}: {chosen}
      </p>
    </div>
  );
}

function RecentlyUsed() {
  const t = useTexts(texts);
  const [recent, addRecent] = useRecentCommands("recent-commands");
  const all = [t.calendar, t.members, t.invoices, t.note, t.event, t.invite];
  return (
    <Command style={{ width: 440 }}>
      <CommandInput />
      <CommandList>
        <CommandEmpty />
        <CommandGroup heading={t.recentGroup} hideOnSearch>
          {recent.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={t.all}>
          {all.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function ServerResults() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(t.none);
  const [query, setQuery] = useState("");
  const [answered, setAnswered] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setAnswered(query), 600);
    return () => clearTimeout(timer);
  }, [query]);
  return (
    <div style={{ width: 440 }}>
      <Command value={query} onValueChange={setQuery} shouldFilter={false}>
        <CommandInput placeholder={t.searchCustomers} />
        <CommandList loading={query !== answered}>
          <CommandEmpty />
          {t.customers.map(
            (customer, index) =>
              customer.toLowerCase().includes(answered.toLowerCase()) && (
                <CommandItem
                  key={customer}
                  description={t.cities[index]}
                  onSelect={() => setChosen(customer)}
                >
                  {customer}
                </CommandItem>
              ),
          )}
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        {t.customer}: {chosen}
      </p>
    </div>
  );
}

function OtherWords() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(t.none);
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput placeholder={t.keywordsHint} />
        <CommandList>
          <CommandEmpty />
          <CommandItem
            icon={Calendar}
            keywords={t.keywordsOf.calendar}
            onSelect={() => setChosen(t.calendar)}
          >
            {t.calendar}
          </CommandItem>
          <CommandItem
            icon={Users}
            keywords={t.keywordsOf.members}
            onSelect={() => setChosen(t.members)}
          >
            {t.members}
          </CommandItem>
          <CommandItem
            icon={FileText}
            keywords={t.keywordsOf.invoices}
            onSelect={() => setChosen(t.invoices)}
          >
            {t.invoices}
          </CommandItem>
          <CommandItem
            icon={Contrast}
            keywords={t.keywordsOf.theme}
            onSelect={() => setChosen(t.theme)}
          >
            {t.theme}
          </CommandItem>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        {t.chosen}: {chosen}
      </p>
    </div>
  );
}

export default function CommandDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.dialog} note={t.dialogNote} of={InDialog} />
      <Example title={t.inline} of={Inline} />
      <Example title={t.pages} note={t.pagesNote} of={NestedPages} />
      <Example title={t.recent} note={t.recentNote} of={RecentlyUsed} />
      <Example title={t.async} note={t.asyncNote} of={ServerResults} />
      <Example title={t.keywords} note={t.keywordsNote} of={OtherWords} />
    </Examples>
  );
}
