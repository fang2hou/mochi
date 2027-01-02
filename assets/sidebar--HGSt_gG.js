var e={texts:{described:`附帶說明的雙行列表`,wrapped:`長名稱與換行尾端內容`,wrappedNote:`啟用 trailingWraps prop 後，空間不足時列尾內容會移至名稱下方，不會被截斷隱藏。`,membersFor:`邀請成員並設定角色權限`,archiveFor:`一年以上未開啟的舊筆記`,settingsFor:`名稱、語言與通知偏好`,basic:`基本用法`,basicNote:`傳入 current 標示目前所在的項目。`,grouped:`分組導覽`,counted:`顯示數量`,framed:`頁首與頁尾`,searched:`搜尋篩選`,narrowNote:`畫面寬度小於 breakpoint 時會自動轉為抽屜面板，點選頁面後即收合。`,hiding:`收合與調整寬度`,hidingNote:`加上 collapsible 可透過按鈕或 Cmd+B 收合側邊欄；加上 resizable 則可拖曳邊緣調整寬度。`,whole:`應用程式版面`,wholeNote:`設定 storageKey 即可在下次造訪時保留寬度與收合狀態。`,narrow:`窄螢幕模式`,navigation:`筆記`,notes:`筆記`,search:`搜尋頁面`,none:`找不到符合的頁面`,person:`許雅筑`,page:`點選左側項目後，頁面內容會顯示在這裡。`,mine:`個人`,team:`團隊`,more:`更多`,inbox:`收件匣`,today:`今天`,drafts:`草稿`,starred:`已加星號`,minutes:`會議記錄`,members:`成員`,archive:`封存`,settings:`設定`,nested:`巢狀頁面`,nestedNote:`包含目前頁面的分支預設會展開，若該列本身也是頁面可傳入 href。`,docs:`文件`,start:`快速開始`,install:`安裝`,theming:`主題設定`,colors:`色彩`,light:`淺色模式`,dark:`深色模式`,fonts:`字型`,changelog:`更新日誌`},code:{basic:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              收件匣
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              今天
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              草稿
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,groups:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記">
        <SidebarContent>
          <SidebarGroup heading="個人">
            <SidebarItem icon={Inbox} current>
              收件匣
            </SidebarItem>
            <SidebarItem icon={Star}>已加星號</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="團隊">
            <SidebarItem icon={FileText}>會議記錄</SidebarItem>
            <SidebarItem icon={UsersRound}>成員</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-counts":`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              收件匣
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              今天
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              已加星號
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-descriptions":`import { Archive, Settings, UsersRound } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithDescriptions() {
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description="邀請成員並設定角色權限"
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              成員
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description="一年以上未開啟的舊筆記"
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              封存
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description="名稱、語言與通知偏好"
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              設定
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"long-names":`import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function LongNames() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記" style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              會議記錄
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              更新日誌
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              字型
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"nested-pages":`import { useState } from "react";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function NestedPages() {
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="文件">
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label="快速開始">
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                安裝
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label="主題設定"
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label="色彩">
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  淺色模式
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  深色模式
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                字型
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              更新日誌
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"header-and-footer":`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            筆記
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              收件匣
            </SidebarItem>
            <SidebarItem icon={Star}>已加星號</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            許雅筑
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-search":`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["收件匣", "今天", "草稿", "已加星號", "會議記錄"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="筆記" style={{ height: 260 }}>
        <SidebarSearch label="搜尋頁面" value={word} onValueChange={setWord} />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && (
              <SidebarEmpty>找不到符合的頁面</SidebarEmpty>
            )}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"hide-and-widen":`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={184}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label="筆記">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  收件匣
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  今天
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  已加星號
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            點選左側項目後，頁面內容會顯示在這裡。
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,narrow:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>筆記</strong>
      </header>
      <Sidebar label="筆記">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              收件匣
            </SidebarItem>
            <SidebarItem icon={Star}>已加星號</SidebarItem>
            <SidebarItem icon={UsersRound}>成員</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"app-window":`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("今天");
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
          <Sidebar label="筆記">
            <SidebarContent>
              <SidebarGroup heading="個人">
                <SidebarItem icon={Inbox} trailing={12} {...item("收件匣")} />
                <SidebarItem icon={Calendar} trailing={3} {...item("今天")} />
                <SidebarItem icon={NotebookPen} {...item("草稿")} />
              </SidebarGroup>
              <SidebarGroup heading="團隊">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("會議記錄")}
                />
                <SidebarItem icon={UsersRound} trailing={9} {...item("成員")} />
              </SidebarGroup>
              <SidebarGroup heading="更多">
                <SidebarItem icon={Archive} {...item("封存")} />
                <SidebarItem icon={Settings} {...item("設定")} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            點選左側項目後，頁面內容會顯示在這裡。
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}`}};export{e as default};