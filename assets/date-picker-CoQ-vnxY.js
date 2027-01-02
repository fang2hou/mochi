var e={texts:{period:`기간 선택`,periodNote:`mode="range"를 지정하면 하나의 입력란에 시작일과 종료일을 함께 담습니다.`,reporting:`집계 기간`,openEnd:`종료일 미정 기간`,basic:`기본`,empty:`비어 있는 상태`,kept:`지우기 버튼 숨김`,bounds:`선택 가능 기간 제한`,keptNote:`clearable={false}를 전달하면 지우기 버튼이 나타나지 않습니다.`,boundsNote:`12월 7일부터 12월 25일까지만 선택할 수 있습니다.`,langs:`다국어 표기`,langsNote:`날짜 형식과 요일, 버튼 레이블은 페이지 언어 설정에 맞춰 바뀝니다.`,disabled:`비활성화`,due:`마감일`,sceneNote:`날짜 선택 두 개를 연결해 종료일이 시작일보다 앞서지 못하도록 제한한 예시입니다.`,start:`시작일`,end:`종료일`,open:`미정`},code:{basic:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="마감일"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,empty:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="마감일"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,reporting:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Reporting() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return (
    <DatePicker
      mode="range"
      label="집계 기간"
      value={period}
      onValueChange={setPeriod}
      max="2026-12-31"
      style={{ width: 260 }}
    />
  );
}`,kept:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="마감일"
      value={date}
      onValueChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,bounds:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="마감일"
      value={date}
      onValueChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,disabled:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="마감일"
      value={date}
      onValueChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,languages:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,period:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">시작일</span>
        <DatePicker
          label="시작일"
          value={start}
          clearable={false}
          onValueChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">종료일</span>
        <DatePicker
          label="종료일"
          value={end}
          onValueChange={setEnd}
          min={start}
          placeholder="미정"
        />
      </div>
    </div>
  );
}`}};export{e as default};