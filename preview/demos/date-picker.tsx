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
  title: { ja: "日付ピッカー", zh: "日期选择器", en: "Date picker" },
  group: "time",
};

export const texts = defineTexts({
  ja: {
    period: "期間の選択",
    periodNote:
      'mode="range"を指定すると、1つの入力欄で開始日と終了日を扱えます。',
    reporting: "集計期間",
    openEnd: "終了日未定の期間",
    basic: "基本",
    empty: "未選択",
    kept: "クリアボタンなし",
    bounds: "選択できる期間",
    keptNote: "clearable={false} でクリアボタンを非表示にします。",
    boundsNote: "min と max で12月7日から25日までに制限しています。",
    langs: "多言語表示",
    langsNote: "日付の書式、曜日、ラベルはロケールに従います。",
    disabled: "無効",
    due: "期限",
    sceneNote: "終了日は開始日より前を選べません。",
    start: "開始日",
    end: "終了日",
    open: "未定",
  },
  zh: {
    period: "日期范围",
    periodNote: '设置mode="range"后，单个输入框即可容纳开始和结束日期。',
    reporting: "统计周期",
    openEnd: "可选的结束日期",
    basic: "基本用法",
    empty: "未选择",
    kept: "隐藏清除按钮",
    bounds: "可选范围",
    keptNote: "设为 clearable={false} 后隐藏清除按钮。",
    boundsNote: "只能选 12 月 7 日到 25 日。",
    langs: "语言",
    langsNote: "格式、星期和按钮文字都跟随界面语言。",
    disabled: "禁用",
    due: "截止日期",
    sceneNote: "结束日期不能早于开始日期。",
    start: "开始日期",
    end: "结束日期",
    open: "待定",
  },
  en: {
    period: "Date range",
    periodNote: 'With mode="range", one field holds both days.',
    reporting: "Reporting period",
    openEnd: "Open end date",
    basic: "Basic",
    empty: "Empty",
    kept: "Without clear button",
    bounds: "Min and max dates",
    keptNote: "Pass clearable={false} to hide the clear button.",
    boundsNote: "Dates outside Dec 7 to Dec 25 are disabled.",
    langs: "Languages",
    langsNote:
      "The date format, weekdays, and button labels follow the page locale.",
    disabled: "Disabled",
    due: "Due date",
    sceneNote:
      "Pair two pickers so the end date can’t be set earlier than the start date.",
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
      onValueChange={setDate}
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
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}

function Reporting() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return (
    <DatePicker
      mode="range"
      label={t.reporting}
      value={period}
      onValueChange={setPeriod}
      max="2026-12-31"
      style={{ width: 260 }}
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
      onValueChange={setDate}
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
      onValueChange={setDate}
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
      onValueChange={setDate}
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
          onValueChange={(next) => {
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
          onValueChange={setEnd}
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
      <Example title={t.period} note={t.periodNote} of={Reporting} />
      <Example title={t.kept} note={t.keptNote} of={Kept} />
      <Example title={t.bounds} note={t.boundsNote} of={Bounds} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.langs} note={t.langsNote} of={Languages} />
      <Example title={t.openEnd} note={t.sceneNote} of={Period} />
    </Examples>
  );
}
