var e={texts:{basic:`基本用法`,basicNote:`預設使用 lucide-react 的外框圖示。`,filled:`實心圖示`,filledNote:`啟用或選取狀態請改用 lucide-extended-react 的實心圖示。`,duotone:`雙色調圖示`,duotoneNote:`空白狀態等需要柔和視覺的區塊（20 px 以上，尤其是淺色模式），適合使用 lucide-extended-react 的雙色調圖示。`,off:`關閉`,on:`開啟`,sizes:`尺寸`,sizesNote:`線條粗細會隨尺寸微調，讓不同大小的圖示維持一致的視覺份量。`,optical:`視覺大小微調`,opticalNote:`視覺上偏小的圖示可傳入 opticalScale（例如 1.15）放大，與鄰近圖示對齊。`,before:`調整前`,after:`調整後`,own:`專屬實心圖示`,ownNote:`實心的暫停與停止圖示請使用 PauseGlyph 與 StopGlyph。`,scene:`錄音控制列`,sceneNote:`將圖示直接放進按鈕裡，不要另外墊在帶底色的方塊上。`,stop:`停止錄音`,pause:`暫停`,mic:`測試麥克風`,search:`搜尋`},code:{basic:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";

export function Basic() {
  return <Icon icon={Search} />;
}`,filled:`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";

export function Filled() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>關閉</span>
        <Icon icon={Pin} size={20} />
        <Icon icon={Star} size={20} />
        <Icon icon={Bookmark} size={20} />
        <Icon icon={Bell} size={20} />
      </div>
      <div style={row}>
        <span>開啟</span>
        <Icon icon={PinFilled} size={20} />
        <Icon icon={StarFilled} size={20} />
        <Icon icon={BookmarkFilled} size={20} />
        <Icon icon={BellFilled} size={20} />
      </div>
    </div>
  );
}`,duotone:`import {
  FolderOpenDuotone,
  InboxDuotone,
  SearchXDuotone,
} from "lucide-extended-react";
import { Icon } from "./ui/icon";

export function Duotone() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Icon icon={InboxDuotone} size={24} />
      <Icon icon={FolderOpenDuotone} size={24} />
      <Icon icon={SearchXDuotone} size={24} />
    </div>
  );
}`,sizes:`import { Settings } from "lucide-react";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </div>
  );
}`,"optical-size":`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

export function OpticalSize() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>調整前</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>調整後</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}`,"own-shapes":`import { PauseGlyph, StopGlyph } from "./ui/icon";

export function OwnShapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </div>
  );
}`,"recording-controls":`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

export function RecordingControls() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <Button tone="secondary" leading={<StopGlyph size={16} />}>
        停止錄音
      </Button>
      <Button tone="secondary" leading={<PauseGlyph size={16} />}>
        暫停
      </Button>
      <Button tone="secondary" leading={<Icon icon={Mic} />}>
        測試麥克風
      </Button>
      <IconButton label="搜尋">
        <Icon icon={Search} size={20} />
      </IconButton>
    </div>
  );
}`}};export{e as default};