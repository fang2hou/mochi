var e={texts:{basic:`기본`,basicNote:`태그나 속성, 적용 중인 필터에는 칩을 쓰고, 짧은 상태 표시에는 배지를 씁니다.`,tones:`톤`,before:`회의 전`,guests:`참석자`,client:`고객사`,logged:`기록됨`,unsaved:`저장 안 됨`,three:`3건`,ai:`AI 제안`,deeper:`차분한 배경 위`,leading:`앞쪽 아이콘`,loggedAt:`오후 2:32 기록`,trailing:`뒤쪽 요소`,name:`김서연`,scene:`저장 상태 전환`,sceneNote:`문서 제목을 클릭하면 저장 상태가 순서대로 바뀝니다.`,title:`4분기 실적 리뷰`,editing:`편집 중`,saving:`저장 중`,saved:`저장됨`,remove:`제거 가능`,filters:`적용된 필터`,filtersLabel:`필터`,filterSize:`M 사이즈`,filterColour:`세이지`,filterPrice:`80,000원 이하`,filterStock:`재고 있음`,clearAll:`전체 해제`,restore:`초기화`},code:{basic:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>회의 전</Chip>;
}`,tones:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">회의 전</Chip>
      <Chip tone="quiet">참석자</Chip>
      <Chip tone="accent">고객사</Chip>
      <Chip tone="success">기록됨</Chip>
      <Chip tone="warning">저장 안 됨</Chip>
      <Chip tone="danger">3건</Chip>
      <Chip tone="ai">AI 제안</Chip>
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
        고객사
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        오후 2:32 기록
      </Chip>
    </div>
  );
}`,trailing:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>김서연</Chip>;
}`,removable:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function Removable() {
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>김서연</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      초기화
    </Button>
  );
}`,"active-filters":`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function ActiveFilters() {
  const all = ["M 사이즈", "세이지", "80,000원 이하", "재고 있음"];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label="필터"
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
        {filters.length > 0 ? "전체 해제" : "초기화"}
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
        <strong>4분기 실적 리뷰</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "편집 중"}
          {state === 1 && <Thinking label="저장 중" />}
          {state === 2 && "저장됨"}
        </Chip>
      </span>
    </Button>
  );
}`}};export{e as default};