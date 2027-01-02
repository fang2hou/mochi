var e={texts:{sizes:`尺寸`,basic:`基本用法`,basicNote:`按一下 Tab 將焦點移至分頁列，再用左右方向鍵切換分頁。`,switch:`切換檢視`,withDisabled:`停用單一分頁`,shortNames:`自動縮短名稱`,shortIcons:`縮短為圖示`,shortening:`空間不足時的縮短效果`,listShort:`清單`,talkShort:`講稿`,scene:`側邊面板`,sceneNote:`啟用 fill 後分頁會均分面板的整個寬度，拖曳邊緣的控點即可檢視變化。`,info:`會議資訊`,list:`確認清單`,listText:`上線前有 3 項待確認：正式上線日期、各工作項目負責人，以及既有系統串接方式。`,digest:`重點摘要`,digestText:`下個月上線前，先提供兩種報價方案給客戶評估。`,talk:`逐字稿`,talkText:`會議一開始先提到：「我們先聽聽第一線使用者的實際回饋。」`,memo:`備註`,memoText:`下次同步會議記得邀請工程部一起參與。`,three:`上線前有 3 項待確認事項。`,later:`重點摘要會在會議結束後產生。`,tabsRoom:`適應可用空間`,tabsRoomNote:`當已選取項目的操作按鈕出現時，右側分頁會自動收合為圖示。`,selectAll:`全選`,archive:`封存`,remove:`刪除`,mails:`訊息`,inbox:`收件匣`,unread:`未讀`,sent:`已寄出`,inboxText:`雅婷寄來了下週設計檢討會議的議程草稿。`,unreadText:`冠宇分享了新版圖示規範的測試連結。`,sentText:`已將上個月的差旅費用單據寄給財務部門。`},code:{basic:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切換檢視" widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          確認清單
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          重點摘要
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          逐字稿
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          備註
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        上線前有 3
        項待確認：正式上線日期、各工作項目負責人，以及既有系統串接方式。
      </TabsPanel>
      <TabsPanel value="digest">
        下個月上線前，先提供兩種報價方案給客戶評估。
      </TabsPanel>
      <TabsPanel value="talk">
        會議一開始先提到：「我們先聽聽第一線使用者的實際回饋。」
      </TabsPanel>
      <TabsPanel value="memo">下次同步會議記得邀請工程部一起參與。</TabsPanel>
    </Tabs>
  );
}`,sizes:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="切換檢視" size={size}>
        <TabsTab value="list">確認清單</TabsTab>
        <TabsTab value="digest">重點摘要</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,"short-names":`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortNames() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切換檢視" shorten="all" widths="own">
        <TabsTab value="list" short="清單">
          確認清單
        </TabsTab>
        <TabsTab value="digest">重點摘要</TabsTab>
        <TabsTab value="talk" short="講稿">
          逐字稿
        </TabsTab>
        <TabsTab value="memo">備註</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        上線前有 3
        項待確認：正式上線日期、各工作項目負責人，以及既有系統串接方式。
      </TabsPanel>
      <TabsPanel value="digest">
        下個月上線前，先提供兩種報價方案給客戶評估。
      </TabsPanel>
      <TabsPanel value="talk">
        會議一開始先提到：「我們先聽聽第一線使用者的實際回饋。」
      </TabsPanel>
      <TabsPanel value="memo">下次同步會議記得邀請工程部一起參與。</TabsPanel>
    </Tabs>
  );
}`,"short-icons":`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortIcons() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切換檢視" shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          確認清單
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          重點摘要
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          逐字稿
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          備註
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        上線前有 3
        項待確認：正式上線日期、各工作項目負責人，以及既有系統串接方式。
      </TabsPanel>
      <TabsPanel value="digest">
        下個月上線前，先提供兩種報價方案給客戶評估。
      </TabsPanel>
      <TabsPanel value="talk">
        會議一開始先提到：「我們先聽聽第一線使用者的實際回饋。」
      </TabsPanel>
      <TabsPanel value="memo">下次同步會議記得邀請工程部一起參與。</TabsPanel>
    </Tabs>
  );
}`,"beside-actions":`import { Archive, Inbox, Mail, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function BesideActions() {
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
            aria-label="全選"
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
                "grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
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
              <IconButton label="封存">
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label="刪除">
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label="訊息" shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              收件匣
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              未讀
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              已寄出
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">
          雅婷寄來了下週設計檢討會議的議程草稿。
        </TabsPanel>
        <TabsPanel value="unread">冠宇分享了新版圖示規範的測試連結。</TabsPanel>
        <TabsPanel value="sent">
          已將上個月的差旅費用單據寄給財務部門。
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,shortening:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label="切換檢視" shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          確認清單
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          重點摘要
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          逐字稿
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          備註
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </div>
    </ResizableFrame>
  );
}`,disabled:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="切換檢視" size="compact" widths="own">
        <TabsTab value="list">確認清單</TabsTab>
        <TabsTab value="digest">重點摘要</TabsTab>
        <TabsTab value="talk" disabled>
          逐字稿
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">上線前有 3 項待確認事項。</TabsPanel>
      <TabsPanel value="digest">重點摘要會在會議結束後產生。</TabsPanel>
    </Tabs>
  );
}`,"side-panel":`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="會議資訊" fill widths="own" shorten="auto">
          <TabsTab value="list" short={ListChecks}>
            確認清單
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            重點摘要
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            逐字稿
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            備註
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">
          上線前有 3
          項待確認：正式上線日期、各工作項目負責人，以及既有系統串接方式。
        </TabsPanel>
        <TabsPanel value="digest">
          下個月上線前，先提供兩種報價方案給客戶評估。
        </TabsPanel>
        <TabsPanel value="talk">
          會議一開始先提到：「我們先聽聽第一線使用者的實際回饋。」
        </TabsPanel>
        <TabsPanel value="memo">下次同步會議記得邀請工程部一起參與。</TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`}};export{e as default};