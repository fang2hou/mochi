var e={texts:{basic:`基本用法`,basicNote:`同一個面板會移動到指標所在的項目，並依 columns 設定的欄數貼合內容大小。`,current:`目前頁面`,currentNote:`active 用於標示目前所在頁面，螢幕報讀軟體也能辨識。`,narrow:`窄版空間`,narrowNote:`當空間放不下所有項目時，相同的內容會自動收進抽屜選單。`,brand:`晴島`,product:`產品`,calendar:`行事曆`,calendarText:`查看成員空檔並預約會議室`,documents:`文件`,documentsText:`多人共同編輯，保留清楚的修改紀錄`,chat:`聊天`,chatText:`簡短提問，即時回覆`,invoices:`請款單`,invoicesText:`寄出請款單並追蹤入帳狀態`,resources:`資源`,guides:`使用指南`,courses:`課程`,news:`最新動態`,help:`說明中心`,prices:`方案價格`,overview:`總覽`,signIn:`登入`},code:{"site-head":`import {
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  LifeBuoy,
  MessagesSquare,
  Newspaper,
  ReceiptText,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function SiteHead() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>晴島</strong>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>產品</NavigationMenuTrigger>
            <NavigationMenuContent columns={2}>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={CalendarDays}
                description="查看成員空檔並預約會議室"
              >
                行事曆
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={FileText}
                description="多人共同編輯，保留清楚的修改紀錄"
              >
                文件
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={MessagesSquare}
                description="簡短提問，即時回覆"
              >
                聊天
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={ReceiptText}
                description="寄出請款單並追蹤入帳狀態"
              >
                請款單
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>資源</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={BookOpen}
              >
                使用指南
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={GraduationCap}
              >
                課程
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={Newspaper}
              >
                最新動態
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={LifeBuoy}
              >
                說明中心
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/site-head">
              方案價格
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button tone="ghost">登入</Button>
    </header>
  );
}`,"current-page":`import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";

export function CurrentPage() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            總覽
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page" active>
            方案價格
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            說明中心
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`,"narrow-place":`import { BookOpen, CalendarDays, FileText, Newspaper } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function NarrowPlace() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 200,
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>晴島</strong>
      <NavigationMenu style={{ display: "grid", justifyItems: "end" }}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>產品</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={CalendarDays}
                description="查看成員空檔並預約會議室"
              >
                行事曆
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={FileText}
                description="多人共同編輯，保留清楚的修改紀錄"
              >
                文件
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>資源</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={BookOpen}
              >
                使用指南
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={Newspaper}
              >
                最新動態
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/narrow-place">
              方案價格
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
}`}};export{e as default};