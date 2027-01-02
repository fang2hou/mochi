var e={texts:{basic:`基本用法`,basicNote:`Chip 適合標示標籤、屬性或已套用的篩選條件；單純的狀態請改用 Badge。`,tones:`色調`,before:`會前準備`,guests:`出席者`,client:`客戶`,logged:`已記錄`,unsaved:`未儲存`,three:`3 個項目`,ai:`AI 建議`,deeper:`深色底面`,leading:`前置圖示`,loggedAt:`14:32 記錄`,trailing:`後置元素`,name:`許雅筑`,scene:`儲存狀態切換`,sceneNote:`點擊文件標題可依序切換不同儲存狀態。`,title:`Q4 營運檢討報告`,editing:`編輯中`,saving:`儲存中`,saved:`已儲存`,remove:`可移除`,filters:`已套用的篩選條件`,filtersLabel:`篩選條件`,filterSize:`M號`,filterColour:`鼠尾草綠`,filterPrice:`1,500元以下`,filterStock:`現貨`,clearAll:`全部清除`,restore:`重設`},code:{basic:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>會前準備</Chip>;
}`,tones:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">會前準備</Chip>
      <Chip tone="quiet">出席者</Chip>
      <Chip tone="accent">客戶</Chip>
      <Chip tone="success">已記錄</Chip>
      <Chip tone="warning">未儲存</Chip>
      <Chip tone="danger">3 個項目</Chip>
      <Chip tone="ai">AI 建議</Chip>
    </div>
  );
}`,"on-sunken":`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,"with-icon":`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        客戶
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        14:32 記錄
      </Chip>
    </div>
  );
}`,trailing:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>許雅筑</Chip>;
}`,removable:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function Removable() {
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>許雅筑</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      重設
    </Button>
  );
}`,"active-filters":`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function ActiveFilters() {
  const all = ["M號", "鼠尾草綠", "1,500元以下", "現貨"];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label="篩選條件"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--group-gap)",
        width: 520,
      }}
    >
      {filters.map((filter) => (
        <Chip
          key={filter}
          onRemove={() => setFilters(filters.filter((each) => each !== filter))}
        >
          {filter}
        </Chip>
      ))}
      <Button
        tone="plain"
        size="compact"
        onClick={() => setFilters(filters.length > 0 ? [] : all)}
      >
        {filters.length > 0 ? "全部清除" : "重設"}
      </Button>
    </div>
  );
}`,"saving-state":`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-lead)",
        }}
      >
        <strong>Q4 營運檢討報告</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "編輯中"}
          {state === 1 && <Thinking label="儲存中" />}
          {state === 2 && "已儲存"}
        </Chip>
      </span>
    </Button>
  );
}`}};export{e as default};