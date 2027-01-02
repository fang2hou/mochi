var e={texts:{basic:`基本用法`,sideTitle:`顯示方向`,alignTitle:`對齊方式`,alwaysOpen:`保持開啟`,edgeTitle:`邊界避讓`,placing:`方向與對齊`,top:`顯示於上方`,right:`顯示於右側`,bottom:`顯示於下方`,left:`顯示於左側`,start:`對齊起點`,center:`置中對齊`,end:`對齊終點`,copyShared:`複製分享連結`,share:`分享`,content:`提示內容`,shortcut:`顯示快捷鍵`,undo:`復原`,redo:`重做`,long:`多行文字`,longText:`知道連結的人都能檢視這份會議記錄，但無法編輯。`,shareIt:`分享`,disabled:`停用狀態`,never:`不會顯示`,noHint:`無工具提示`,clipped:`捲動與裁切容器`,clippedNote:`工具提示透過 Portal 繪製，不會被捲動區域或 overflow 裁切遮住。`,inScroll:`捲動容器內`,weekly:`每週會議記錄`,moreActions:`更多操作`,atEdge:`邊界避讓`,notifyAll:`會通知這場會議的所有出席者`,edgeButton:`靠邊按鈕`,scene:`編輯器工具列`,sceneNote:`以 TooltipProvider 包住工具列後，滑鼠移入第一個按鈕滿 400 ms 會顯示提示，接著移到相鄰按鈕則會立即顯示。`,format:`文字格式`,bold:`粗體`,italic:`斜體`,strike:`刪除線`,link:`插入連結`,bullets:`項目符號清單`,numbers:`編號清單`,parts:`子元件組合`,saving:`儲存狀態`,savedAgo:`3 分鐘前已儲存`},code:{basic:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Basic() {
  return (
    <Tooltip label="複製分享連結">
      <Button tone="secondary">分享</Button>
    </Tooltip>
  );
}`,sides:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Tooltip label="顯示於上方" side="top">
        <Button tone="secondary">top</Button>
      </Tooltip>
      <Tooltip label="顯示於右側" side="right">
        <Button tone="secondary">right</Button>
      </Tooltip>
      <Tooltip label="顯示於下方" side="bottom">
        <Button tone="secondary">bottom</Button>
      </Tooltip>
      <Tooltip label="顯示於左側" side="left">
        <Button tone="secondary">left</Button>
      </Tooltip>
    </div>
  );
}`,alignment:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Tooltip label="對齊起點" align="start">
        <Button tone="secondary">start</Button>
      </Tooltip>
      <Tooltip label="置中對齊" align="center">
        <Button tone="secondary">center</Button>
      </Tooltip>
      <Tooltip label="對齊終點" align="end">
        <Button tone="secondary">end</Button>
      </Tooltip>
    </div>
  );
}`,"held-open":`import { Share2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function HeldOpen() {
  return (
    <Tooltip label="複製分享連結" open side="right">
      <IconButton label="分享" tooltip={false} tone="secondary">
        <Icon icon={Share2} size={20} />
      </IconButton>
    </Tooltip>
  );
}`,"with-shortcut":`import { Redo2, Undo2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function WithShortcut() {
  return (
    <div style={{ display: "flex", gap: "var(--space-4)" }}>
      <Tooltip label="復原" shortcut="⌘Z">
        <IconButton label="復原" tooltip={false} tone="secondary">
          <Icon icon={Undo2} size={20} />
        </IconButton>
      </Tooltip>
      <Tooltip label="重做" shortcut="⌘⇧Z">
        <IconButton label="重做" tooltip={false} tone="secondary">
          <Icon icon={Redo2} size={20} />
        </IconButton>
      </Tooltip>
    </div>
  );
}`,"long-text":`import { Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function LongText() {
  return (
    <Tooltip label="知道連結的人都能檢視這份會議記錄，但無法編輯。">
      <Button tone="secondary" leading={<Icon icon={Share2} />}>
        分享
      </Button>
    </Tooltip>
  );
}`,disabled:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Disabled() {
  return (
    <Tooltip label="不會顯示" disabled>
      <Button tone="ghost">無工具提示</Button>
    </Tooltip>
  );
}`,"from-parts":`import { Button } from "./ui/button";
import { TooltipContent, TooltipRoot, TooltipTrigger } from "./ui/tooltip";

export function FromParts() {
  return (
    <TooltipRoot>
      <TooltipTrigger render={<Button tone="ghost" />}>儲存狀態</TooltipTrigger>
      <TooltipContent side="top" align="start">
        3 分鐘前已儲存
      </TooltipContent>
    </TooltipRoot>
  );
}`,"never-cut-off":`import { MoreHorizontal } from "lucide-react";
import { type CSSProperties } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

const box = {
  "--holder-height": "52px",
  "--holder-radius": "var(--surface-radius-control)",
  "--holder-inset": "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-8)",
  width: 320,
  height: 52,
  padding: "0 var(--space-4) 0 var(--space-7)",
  overflow: "hidden",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-subtle)",
} as CSSProperties;

export function NeverCutOff() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div className="ui-holder" style={box}>
        <strong>每週會議記錄</strong>
        <IconButton
          label="更多操作"
          style={{ borderRadius: "var(--inner-radius)" }}
        >
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
      </div>
      <div className="ui-holder" style={box}>
        <strong>每週會議記錄</strong>
        <Tooltip label="更多操作">
          <IconButton
            label="更多操作"
            tooltip={false}
            style={{ borderRadius: "var(--inner-radius)" }}
          >
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}`,"at-the-edge":`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function AtTheEdge() {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
      <Tooltip label="會通知這場會議的所有出席者" side="right">
        <Button tone="secondary">靠邊按鈕</Button>
      </Tooltip>
    </div>
  );
}`,"editor-toolbar":`import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  type LucideIcon,
  Strikethrough,
} from "lucide-react";
import { type CSSProperties } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip, TooltipProvider } from "./ui/tooltip";

function Tool({
  icon,
  label,
  shortcut,
}: {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly shortcut: string;
}) {
  return (
    <Tooltip label={label} shortcut={shortcut}>
      <IconButton
        label={label}
        tooltip={false}
        size="small"
        style={{ borderRadius: "var(--inner-radius)" }}
      >
        <Icon icon={icon} />
      </IconButton>
    </Tooltip>
  );
}

export function EditorToolbar() {
  return (
    <TooltipProvider>
      <div
        role="toolbar"
        aria-label="文字格式"
        className="ui-holder"
        style={
          {
            "--holder-height": "42px",
            "--holder-radius": "var(--radius-button-group)",
            "--holder-inset": "5px",
            display: "flex",
            alignItems: "center",
            gap: "var(--control-gap)",
            padding: "var(--space-2)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--holder-corner)",
            cornerShape: "squircle",
            background: "var(--color-surface)",
            boxShadow: "var(--shadow-raised)",
          } as CSSProperties
        }
      >
        <Tool icon={Bold} label="粗體" shortcut="⌘B" />
        <Tool icon={Italic} label="斜體" shortcut="⌘I" />
        <Tool icon={Strikethrough} label="刪除線" shortcut="⌘⇧X" />
        <Tool icon={Link} label="插入連結" shortcut="⌘K" />
        <span
          style={{
            height: 20,
            margin: "0 var(--space-2)",
            borderInlineStart: "1px solid var(--color-border)",
          }}
        />
        <Tool icon={List} label="項目符號清單" shortcut="⌘⇧8" />
        <Tool icon={ListOrdered} label="編號清單" shortcut="⌘⇧7" />
      </div>
    </TooltipProvider>
  );
}`}};export{e as default};