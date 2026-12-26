import { useState } from "react";
import { DatePicker } from "../../registry/ui/date-picker";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "日付ピッカー", zh: "日期选择", en: "Date picker" },
  group: "time",
  order: 4,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    empty: "未選択",
    kept: "クリア不可",
    bounds: "選択範囲の制限",
    keptNote: "clearable={false} を指定するとクリアボタンを非表示にします。",
    boundsNote: "min と max で12月7日から25日までの日付に制限しています。",
    langs: "多言語表示",
    langsNote: "日付の書式、曜日、ボタンのラベルはすべてロケールに従います。",
    disabled: "無効",
    due: "期限",
    scene: "開始日と終了日の連動",
    sceneNote:
      "終了日の min に開始日を渡して、開始日より前の日付を選べないようにします。",
    start: "開始日",
    end: "終了日",
    open: "未定",
  },
  zh: {
    basic: "基本用法",
    empty: "未填写",
    kept: "不可清除",
    bounds: "可选范围",
    keptNote: "关掉 clearable 后，就没有清除日期的按钮。",
    boundsNote: "只能选 12 月 7 日到 25 日。",
    langs: "语言",
    langsNote: "格式、星期和按钮文字都跟随界面语言。",
    disabled: "禁用",
    due: "截止日期",
    scene: "选定一段日期",
    sceneNote: "结束日不会早于开始日。",
    start: "开始日期",
    end: "结束日期",
    open: "待定",
  },
  en: {
    basic: "Basic",
    empty: "Empty",
    kept: "Cannot be cleared",
    bounds: "Within bounds",
    keptNote: "Without clearable there is no button to take the date away.",
    boundsNote: "Only 7 to 25 December can be chosen.",
    langs: "Languages",
    langsNote:
      "The format, the weekdays and the buttons follow the language of the page.",
    disabled: "Disabled",
    due: "Due date",
    scene: "Setting a period",
    sceneNote: "The end cannot come before the start.",
    start: "Start date",
    end: "End date",
    open: "Not set",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label={t.due}
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}

function Empty() {
  const t = useTexts(texts);
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label={t.due}
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}

function Kept() {
  const t = useTexts(texts);
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label={t.due}
      value={date}
      onChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}

function Bounds() {
  const t = useTexts(texts);
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label={t.due}
      value={date}
      onChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label={t.due}
      value={date}
      onChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

function Period() {
  const t = useTexts(texts);
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">{t.start}</span>
        <DatePicker
          label={t.start}
          value={start}
          clearable={false}
          onChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">{t.end}</span>
        <DatePicker
          label={t.end}
          value={end}
          onChange={setEnd}
          min={start}
          placeholder={t.open}
        />
      </div>
    </div>
  );
}

export default function DatePickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.kept} note={t.keptNote} of={Kept} />
      <Example title={t.bounds} note={t.boundsNote} of={Bounds} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.langs} note={t.langsNote} of={Languages} />
      <Example title={t.scene} note={t.sceneNote} of={Period} />
    </Examples>
  );
}
