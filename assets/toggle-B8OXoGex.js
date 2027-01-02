var e={texts:{basic:`基本用法`,pressed:`按下狀態`,pressedTones:`按下時的色調`,iconOnly:`僅圖示`,pressedIcons:`按下時的圖示`,counted:`顯示數量`,iconSizes:`圖示尺寸`,iconNote:`僅顯示圖示時，請傳入 label 提供無障礙名稱。`,tones:`色調`,tonesNote:`啟用時文字會轉為粗體，但按鈕寬度保持不變。`,unread:`僅看未讀`,pin:`釘選`,disabled:`停用`,sizes:`尺寸`,star:`收藏`,filled:`按下時改為實心圖示`,filledNote:`透過 pressedIcon 指定啟用狀態下要替換的實心圖示。`,bookmark:`書籤`,notify:`通知`,mine:`我負責的`,bold:`粗體`,scene:`追蹤動態按鈕`,follow:`追蹤更新`,group:`切換按鈕群組`,several:`多選`,joined:`相連按鈕列`,joinedNote:`傳入 joined 讓整組切換按鈕連成同一條控制列。`,kind:`類型`,customer:`客戶`,product:`產品`,person:`成員`,term:`專有名詞`,format:`文字樣式`,italic:`斜體`,underline:`底線`,strike:`刪除線`,sentence:`這段文字會即時套用上方選取的格式。`,groupNote:`預設為單選，再次點擊已選取的項目即可取消選取。`,styled:`文字格式工具列`},code:{basic:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>僅看未讀</Toggle>;
}`,group:`import { Toggle, ToggleGroup } from "./ui/toggle";

export function Group() {
  return (
    <ToggleGroup label="類型" defaultValue={["customer"]}>
      <Toggle value="customer">客戶</Toggle>
      <Toggle value="product">產品</Toggle>
      <Toggle value="person">成員</Toggle>
    </ToggleGroup>
  );
}`,several:`import { useState } from "react";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="類型" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">客戶</Toggle>
      <Toggle value="product">產品</Toggle>
      <Toggle value="person">成員</Toggle>
      <Toggle value="term">專有名詞</Toggle>
    </ToggleGroup>
  );
}`,pressed:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>僅看未讀</Toggle>;
}`,tones:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">僅看未讀</Toggle>
      <Toggle tone="quiet">僅看未讀</Toggle>
      <Toggle tone="plain">僅看未讀</Toggle>
    </div>
  );
}`,"pressed-tones":`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        僅看未讀
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        僅看未讀
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        僅看未讀
      </Toggle>
    </div>
  );
}`,"icon-only":`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="釘選"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="釘選" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="釘選" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,"pressed-icons":`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="釘選"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="釘選"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="釘選"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,"filled-when-on":`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function FilledWhenOn() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label="釘選"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label="收藏"
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label="書籤" pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label="通知" pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}`,joined:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Joined() {
  return (
    <ToggleGroup label="文字樣式" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="粗體" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="斜體" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="底線" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,disabled:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>僅看未讀</Toggle>
      <Toggle disabled defaultPressed>
        僅看未讀
      </Toggle>
    </div>
  );
}`,sizes:`import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        收藏
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        收藏
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        收藏
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        收藏
      </Toggle>
    </div>
  );
}`,"with-count":`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        我負責的
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        我負責的
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        我負責的
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        我負責的
      </Toggle>
    </div>
  );
}`,"icon-sizes":`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="粗體" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="粗體" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="粗體" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="粗體" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,following:`import { BellFilled } from "lucide-extended-react";
import { Bell } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      追蹤更新
    </Toggle>
  );
}`,"styled-sentence":`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="文字樣式"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="粗體" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="斜體" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="底線" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="刪除線" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        這段文字會即時套用上方選取的格式。
      </p>
    </div>
  );
}`}};export{e as default};