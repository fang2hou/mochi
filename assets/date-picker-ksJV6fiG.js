var e={texts:{period:`日期範圍`,periodNote:`設定mode="range"後，單一輸入框即可容納開始與結束日期。`,reporting:`統計期間`,openEnd:`可選的結束日期`,basic:`基本用法`,empty:`未選取狀態`,kept:`隱藏清除按鈕`,bounds:`限制日期範圍`,keptNote:`傳入 clearable={false} 隱藏清除按鈕。`,boundsNote:`12月7日至 12月25日以外的日期皆無法選取。`,langs:`多語言格式`,langsNote:`日期格式、星期與按鈕文字皆跟隨頁面語系。`,disabled:`停用`,due:`截止日期`,sceneNote:`串聯兩個日期選擇器，讓結束日期不會早於開始日期。`,start:`開始日期`,end:`結束日期`,open:`未設定`},code:{basic:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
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
      label="截止日期"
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
      label="統計期間"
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
      label="截止日期"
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
      label="截止日期"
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
      label="截止日期"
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
        <span className="ui-label">開始日期</span>
        <DatePicker
          label="開始日期"
          value={start}
          clearable={false}
          onValueChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">結束日期</span>
        <DatePicker
          label="結束日期"
          value={end}
          onValueChange={setEnd}
          min={start}
          placeholder="未設定"
        />
      </div>
    </div>
  );
}`}};export{e as default};