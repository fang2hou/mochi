var e={texts:{shortNames:`짧은 이름`,shortIcons:`아이콘으로 축약`,shortening:`축약 조건`,weekday:`요일`,monday:`월요일`,tuesday:`화요일`,wednesday:`수요일`,mon:`월`,tue:`화`,wed:`수`,iconColors:`아이콘 색상`,app:`앱`,docs:`문서`,sheets:`시트`,slides:`슬라이드`,basic:`기본`,basicNote:``,sizes:`크기`,sizesNote:`높이는 40px, 36px, 32px 세 가지입니다.`,icons:`아이콘 포함`,iconOnly:`아이콘 단독`,counts:`건수 표시`,loading:`건수 불러오는 중`,disabled:`비활성화`,option:`특정 항목 비활성화`,fill:`전체 너비 균등 분할`,scene:`상태별 목록 필터`,period:`기간`,day:`일간`,week:`주간`,month:`월간`,quarter:`분기`,view:`보기 방식`,list:`리스트`,grid:`카드`,board:`보드`,state:`상태`,filter:`상태별 필터`,all:`전체`,open:`예정`,done:`완료`,m1:`분기 실적 리뷰`,m2:`V2 정식 출시 킥오프`,m3:`채용 면접 결과 논의`,room:`여유 공간에 맞춘 표시`,roomNote:`다른 콘텐츠 때문에 공간이 부족해지면 shorten="auto" 설정에 따라 모든 항목 이름이 한꺼번에 아이콘으로 바뀝니다.`,projects:`프로젝트`,search:`프로젝트 검색`,closeSearch:`검색 닫기`},code:{basic:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="기간"
      options={[
        { value: "day", label: "일간" },
        { value: "week", label: "주간" },
        { value: "month", label: "월간" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,"with-icons":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="보기 방식"
      options={[
        { value: "list", label: "리스트", icon: List },
        { value: "grid", label: "카드", icon: LayoutGrid },
        { value: "board", label: "보드", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"icon-only":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="보기 방식"
      options={[
        { value: "list", label: "리스트", icon: List },
        { value: "grid", label: "카드", icon: LayoutGrid },
        { value: "board", label: "보드", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"icon-colors":`import { FileText, Presentation, Table2 } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconColors() {
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label="앱"
      options={[
        {
          value: "docs",
          label: "문서",
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: "시트",
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: "슬라이드",
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}`,"short-names":`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortNames() {
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label="요일"
      options={[
        { value: "monday", label: "월요일", short: "월" },
        { value: "tuesday", label: "화요일", short: "화" },
        { value: "wednesday", label: "수요일", short: "수" },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}`,"short-icons":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label="보기 방식"
      options={[
        { value: "list", label: "리스트", short: List },
        { value: "grid", label: "카드", short: LayoutGrid },
        { value: "board", label: "보드", short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"beside-content":`import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { SearchField } from "./ui/search-field";
import { SegmentedControl } from "./ui/segmented-control";

export function BesideContent() {
  const [view, setView] = useState("list");
  const [searching, setSearching] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (searching) field.current?.querySelector("input")?.focus();
  }, [searching]);
  return (
    <ResizableFrame
      defaultSize={{ width: 440 }}
      minSize={{ width: 280 }}
      style={{ padding: "var(--space-8)" }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <strong
          style={{
            flex: "none",
            maxWidth: searching ? 0 : 120,
            marginInlineEnd: "auto",
            overflow: "clip",
            whiteSpace: "nowrap",
            opacity: searching ? 0 : 1,
            transition:
              "max-width var(--duration-screen) var(--ease-move), opacity var(--fade-out)",
          }}
        >
          프로젝트
        </strong>
        <div
          ref={field}
          inert={!searching}
          style={{
            flex: searching ? "0 1 240px" : "0 1 0px",
            minWidth: 0,
            overflow: "clip",
            overflowClipMargin: 4,
            opacity: searching ? 1 : 0,
            transition:
              "flex-basis var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
          }}
        >
          <SearchField
            size="regular"
            label="프로젝트 검색"
            placeholder="프로젝트 검색"
          />
        </div>
        <IconButton
          label={searching ? "검색 닫기" : "프로젝트 검색"}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label="보기 방식"
          options={[
            { value: "list", label: "리스트", short: List },
            { value: "grid", label: "카드", short: LayoutGrid },
            { value: "board", label: "보드", short: Columns3 },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
    </ResizableFrame>
  );
}`,shortening:`import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Shortening() {
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: "월요일", short: "월" },
    { value: "tuesday", label: "화요일", short: "화" },
    { value: "wednesday", label: "수요일", short: "수" },
  ];
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 160 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <SegmentedControl
          shorten="never"
          label="요일"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="auto"
          label="요일"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="others"
          label="요일"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="all"
          label="요일"
          options={options}
          value={day}
          onValueChange={setDay}
        />
      </div>
    </ResizableFrame>
  );
}`,counts:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="상태"
      options={[
        { value: "all", label: "전체", count: 24 },
        { value: "open", label: "예정", count: 6 },
        { value: "done", label: "완료", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,sizes:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "일간" },
    { value: "week", label: "주간" },
    { value: "month", label: "월간" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="기간"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="기간"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="기간"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,loading:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="상태"
      options={[
        { value: "all", label: "전체", count: "loading" },
        { value: "open", label: "예정", count: "loading" },
        { value: "done", label: "완료", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,disabled:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="기간"
      options={[
        { value: "day", label: "일간" },
        { value: "week", label: "주간" },
        { value: "month", label: "월간" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,"disabled-option":`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="기간"
      options={[
        { value: "day", label: "일간" },
        { value: "week", label: "주간" },
        { value: "month", label: "월간", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,fill:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
  const [period, setPeriod] = useState("week");
  return (
    <div style={{ width: 420 }}>
      <SegmentedControl
        fill
        label="기간"
        options={[
          { value: "day", label: "일간" },
          { value: "week", label: "주간" },
          { value: "month", label: "월간" },
          { value: "quarter", label: "분기" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,filtering:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "분기 실적 리뷰", state: "done" },
    { title: "V2 정식 출시 킥오프", state: "open" },
    { title: "채용 면접 결과 논의", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="상태별 필터"
        options={[
          { value: "all", label: "전체", count: 24 },
          { value: "open", label: "예정", count: 6 },
          { value: "done", label: "완료", count: 18 },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ul
        style={{
          height: 108,
          margin: 0,
          padding: "0 var(--space-6)",
          lineHeight: "36px",
          listStyle: "none",
        }}
      >
        {meetings
          .filter((meeting) => state === "all" || meeting.state === state)
          .map((meeting) => (
            <li key={meeting.title}>{meeting.title}</li>
          ))}
      </ul>
    </div>
  );
}`}};export{e as default};