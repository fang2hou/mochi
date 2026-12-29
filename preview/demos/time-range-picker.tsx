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
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    lang: "ja",
    langs: "多言語表示",
    langsNote:
      "開始時刻を変えると、時間幅を保ったまま終了時刻も動きます。PageUp と PageDown で1時間ずつ移動できます。",
    unset: "未選択",
    unsetNote:
      "unselected を指定すると最初は未選択になり、リストを開いたときの初期位置だけを指定できます。",
    scene: "カレンダーとの組み合わせ",
    sceneNote: "",
  },
  zh: {
    basic: "基本用法",
    lang: "zh",
    langs: "语言",
    langsNote:
      "调整开始时间会自动保持时长不变，按 PageUp、PageDown 可按小时快调。",
    unset: "未选择",
    unsetNote:
      "加上 unselected 时初始为空，range 只用来决定下拉列表打开时停在哪个时间。",
    scene: "日期与时间段",
    sceneNote: "",
  },
  en: {
    basic: "Basic",
    lang: "en",
    langs: "Languages",
    langsNote:
      "Changing the start time shifts the end time to keep the duration. Press PageUp or PageDown to step by an hour.",
    unset: "Unselected",
    unsetNote:
      "Pass unselected to start with no time chosen; range sets which hour the lists scroll to when opened.",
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
      value={range}
      onValueChange={setRange}
      style={{ height: 280 }}
    />
  );
}

function Unset() {
  const [range, setRange] = useState<TimeRange>();
  return (
    <TimeRangePicker
      value={
        range ?? {
          start: new Date(2026, 11, 17, 10, 0).getTime(),
          end: new Date(2026, 11, 17, 11, 30).getTime(),
        }
      }
      unselected={range === undefined}
      onValueChange={setRange}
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
          value={range}
          onValueChange={setRange}
          lang="ja"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="zh">
        <TimeRangePicker
          value={range}
          onValueChange={setRange}
          lang="zh"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="ko">
        <TimeRangePicker
          value={range}
          onValueChange={setRange}
          lang="ko"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="en">
        <TimeRangePicker
          value={range}
          onValueChange={setRange}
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
          style={{ color: "var(--color-text-3)", fontSize: "var(--text-note)" }}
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
          onValueChange={pickDay}
          clearable={false}
          style={{ width: 252, padding: 0 }}
        />
        <TimeRangePicker
          value={schedule}
          onValueChange={setSchedule}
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
