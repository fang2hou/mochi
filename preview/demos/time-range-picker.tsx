import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf, parseIso } from "../../registry/ui/calendar-days";
import { DateLabel } from "../../registry/ui/date-label";
import { formatClock, formatDuration } from "../../registry/ui/time-format";
import { TimeRangePicker } from "../../registry/ui/time-range-picker";
import { type TimeRange, withStart } from "../../registry/ui/time-slots";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "時間帯ピッカー", zh: "时间段选择器", en: "Time range picker" },
  group: "time",
  order: 5,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    lang: "ja",
    langs: "多言語表示",
    langsNote:
      "開始を変えると、終了も同じ長さのまま動きます。PageUp と PageDown で1時間ずつ移動します。",
    unset: "未選択の初期状態",
    unsetNote:
      "unselected を指定すると、開く位置だけを決めて未選択で表示します。",
    scene: "カレンダーとの組み合わせ",
    sceneNote: "日付と時間帯をまとめて選択します。",
  },
  zh: {
    basic: "基本用法",
    lang: "zh",
    langs: "语言",
    langsNote:
      "修改开始时间时结束时间同步顺延，PageUp 与 PageDown 按小时调整。",
    unset: "未选中",
    unsetNote: "传入 unselected，range 仅决定打开位置而不选中。",
    scene: "日期与时间段",
    sceneNote: "在同一个面板里选定日期与时间段。",
  },
  en: {
    basic: "Basic",
    lang: "en",
    langs: "Languages",
    langsNote:
      "Changing the start shifts the end to keep the duration, and PageUp or PageDown steps by an hour.",
    unset: "Unselected",
    unsetNote:
      "With unselected, range sets where the columns open without selecting a time.",
    scene: "Date and time",
    sceneNote: "Pair with Calendar to pick a date and time range in one panel.",
  },
});

function Basic() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <TimeRangePicker
      range={range}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}

function Unset() {
  const [range, setRange] = useState<TimeRange>();
  return (
    <TimeRangePicker
      range={
        range ?? {
          start: new Date(2026, 11, 17, 10, 0).getTime(),
          end: new Date(2026, 11, 17, 11, 30).getTime(),
        }
      }
      unselected={range === undefined}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}

function Languages() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <UiTextProvider language="ja">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ja"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="zh">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="zh"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="ko">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ko"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="en">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="en"
          style={{ height: 280 }}
        />
      </UiTextProvider>
    </div>
  );
}

function DayAndTime() {
  const t = useTexts(texts);
  const [schedule, setSchedule] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  const pickDay = (iso: string) => {
    const day = parseIso(iso);
    if (day === undefined) return;
    const clock = new Date(schedule.start);
    const start = new Date(
      day.year,
      day.month,
      day.day,
      clock.getHours(),
      clock.getMinutes(),
    ).getTime();
    setSchedule(withStart(schedule, start));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-6)",
        }}
      >
        <DateLabel at={schedule.start} />
        <span className="ui-tabular">
          {formatClock(schedule.start)}〜{formatClock(schedule.end)}
        </span>
        <span
          className="ui-tabular"
          style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
        >
          {formatDuration(schedule.end - schedule.start, t.lang)}
        </span>
      </header>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
          padding: "var(--space-4)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
        }}
      >
        <Calendar
          value={isoOf(dayOf(new Date(schedule.start)))}
          onChange={pickDay}
          clearable={false}
          style={{ width: 252, padding: 0 }}
        />
        <TimeRangePicker
          range={schedule}
          onChange={setSchedule}
          style={{ height: 280 }}
        />
      </div>
    </div>
  );
}
export default function TimeRangePickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.langsNote} of={Basic} />
      <Example title={t.unset} note={t.unsetNote} of={Unset} />
      <Example title={t.langs} of={Languages} />
      <Example title={t.scene} note={t.sceneNote} of={DayAndTime} />
    </Examples>
  );
}
