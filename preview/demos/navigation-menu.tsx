import {
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  LifeBuoy,
  MessagesSquare,
  Newspaper,
  ReceiptText,
} from "lucide-react";
import { Button } from "../../registry/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../registry/ui/navigation-menu";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "ナビゲーションメニュー",
    zh: "导航菜单",
    en: "Navigation menu",
  },
  group: "layout",
  order: 18.5,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "1つのパネルがポイントした項目へ移動し、指定した columns の列数に合わせて内容の大きさに変わります。",
    current: "現在のページ",
    currentNote:
      "active は現在開いているページを示し、スクリーンリーダーにも伝わります。",
    narrow: "狭い幅での表示",
    narrowNote:
      "項目が入りきらなくなると、同じ内容が自動的にドロワーへ移ります。",
    brand: "ホトリ",
    product: "製品",
    calendar: "カレンダー",
    calendarText: "空き時間を確認して会議室を予約",
    documents: "ドキュメント",
    documentsText: "変更履歴を残しながら共同編集",
    chat: "チャット",
    chatText: "短い質問と素早いやり取り",
    invoices: "請求書",
    invoicesText: "送付から入金状況の確認まで",
    resources: "リソース",
    guides: "ガイド",
    courses: "講座",
    news: "新着情報",
    help: "ヘルプセンター",
    prices: "料金",
    overview: "概要",
    signIn: "ログイン",
  },
  zh: {
    basic: "基本用法",
    basicNote:
      "同一个面板会移动到指针所在的项目，并按 columns 设定的列数贴合内容尺寸。",
    current: "当前页面",
    currentNote: "active 用于标记当前所在页面，屏幕阅读器也能识别。",
    narrow: "窄屏显示",
    narrowNote: "当空间不足以放下所有名称时，这些项目会自动收进抽屉菜单。",
    brand: "青屿",
    product: "产品",
    calendar: "日历",
    calendarText: "查看成员空闲时间并预订会议室",
    documents: "文档",
    documentsText: "多人协作编辑，修改记录清晰可查",
    chat: "聊天",
    chatText: "随时提问，快速沟通",
    invoices: "账单",
    invoicesText: "发送账单并跟进回款状态",
    resources: "资源",
    guides: "使用指南",
    courses: "课程",
    news: "更新动态",
    help: "帮助中心",
    prices: "价格",
    overview: "概览",
    signIn: "登录",
  },
  en: {
    basic: "Basic",
    basicNote:
      "A single panel slides to the hovered item and resizes to fit its content, laid out by columns.",
    current: "Current page",
    currentNote:
      "Set active to mark the current page, including for screen readers.",
    narrow: "Mobile layout",
    narrowNote:
      "The menu moves the same items automatically into a drawer when they no longer fit.",
    brand: "Harbor",
    product: "Product",
    calendar: "Calendar",
    calendarText: "See who’s free and book a room",
    documents: "Documents",
    documentsText: "Write together with a clear version history",
    chat: "Chat",
    chatText: "Quick questions, fast answers",
    invoices: "Invoices",
    invoicesText: "Send invoices and track what’s paid",
    resources: "Resources",
    guides: "Guides",
    courses: "Courses",
    news: "What’s new",
    help: "Help center",
    prices: "Pricing",
    overview: "Overview",
    signIn: "Sign in",
  },
});

function SiteHead() {
  const t = useTexts(texts);
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>{t.brand}</strong>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t.product}</NavigationMenuTrigger>
            <NavigationMenuContent columns={2}>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={CalendarDays}
                description={t.calendarText}
              >
                {t.calendar}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={FileText}
                description={t.documentsText}
              >
                {t.documents}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={MessagesSquare}
                description={t.chatText}
              >
                {t.chat}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={ReceiptText}
                description={t.invoicesText}
              >
                {t.invoices}
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t.resources}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={BookOpen}
              >
                {t.guides}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={GraduationCap}
              >
                {t.courses}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={Newspaper}
              >
                {t.news}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={LifeBuoy}
              >
                {t.help}
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/site-head">
              {t.prices}
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button tone="ghost">{t.signIn}</Button>
    </header>
  );
}

function CurrentPage() {
  const t = useTexts(texts);
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            {t.overview}
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page" active>
            {t.prices}
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            {t.help}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function NarrowPlace() {
  const t = useTexts(texts);
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 200,
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>{t.brand}</strong>
      <NavigationMenu style={{ display: "grid", justifyItems: "end" }}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t.product}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={CalendarDays}
                description={t.calendarText}
              >
                {t.calendar}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={FileText}
                description={t.documentsText}
              >
                {t.documents}
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t.resources}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={BookOpen}
              >
                {t.guides}
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={Newspaper}
              >
                {t.news}
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/narrow-place">
              {t.prices}
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
}

export default function NavigationMenuDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={SiteHead} />
      <Example title={t.current} note={t.currentNote} of={CurrentPage} />
      <Example title={t.narrow} note={t.narrowNote} of={NarrowPlace} />
    </Examples>
  );
}
