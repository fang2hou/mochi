import { CalendarClock } from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Calendar } from "../../registry/ui/calendar";
import { parseIso } from "../../registry/ui/calendar-days";
import { DatePicker } from "../../registry/ui/date-picker";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "../../registry/ui/drawer";
import { fieldTriggerClass } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { useNarrow } from "../../registry/ui/use-narrow";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "../../registry/ui/form";
import { formatDate } from "../../registry/ui/time-format";
import { type ClockRange, TimePicker } from "../../registry/ui/time-picker";
import { useUiLocale } from "../../registry/ui/ui-text";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "時刻ピッカー", zh: "时间选择器", en: "Time picker" },
  group: "time",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    openNote:
      "inline を指定すると、入力欄を使わずに時刻の一覧をページ内に直接表示します。",
    open: "インライン表示",
    rangeLimitsNote:
      "予約済みの時刻をまたぐことはできませんが、その開始時刻を終了時刻に選ぶことはできます。",
    rangeLimits: "範囲の制限と予約済み時刻",
    nightShift: "夜勤の勤務時間",
    nightNote: "開始時刻以前の終了時刻は、翌日として扱われます。",
    night: "日をまたぐ時間帯",
    rangeNote:
      "開始時刻を変更すると、所要時間を保ったまま終了時刻も移動します。",
    start: "開始時刻",
    empty: "未選択",
    kept: "クリアボタンなし",
    keptNote:
      "clearable={false}を指定すると、選んだ時刻は変更できますが消去はできません。",
    limits: "範囲と間隔",
    limitsNote:
      "min、max、stepで選択肢が決まり、ここでは9:00から18:00まで30分刻みになります。",
    taken: "選べない時刻",
    takenNote:
      "unavailableがtrueを返す時刻は一覧に残りますが、選択はできません。",
    inField: "フォームでの利用",
    inFieldNote:
      "ラベル、説明、エラー、name、required、リセットは他の入力欄と同じように動作します。",
    reminder: "毎日のリマインダー",
    reminderHelp: "平日のこの時刻に通知します",
    needTime: "時刻を選択してください",
    save: "保存",
    clearIt: "リセット",
    dayAndTime: "日付と時刻",
    day: "日付",
    time: "時刻",
    disabled: "無効",
    langs: "多言語表示",
    advice: "使い方のポイント",
    adviceDo1: "15分や30分など、予定を立てやすい間隔にします。",
    adviceDont1: "1分刻みにすると一覧が長くなり、探しにくくなります。",
    adviceDo2:
      '開始時刻と終了時刻の入力には、所要時間を保つ mode="range" を使用します。',
    adviceDont2: "1つの予定に対して時刻ピッカーを2つ並べて使わないでください。",
    end: "終了時刻",
    range: "時間帯",
    meeting: "打ち合わせ",
    booking: "会議室の予約",
    to: "〜",
    withCalendar: "Calendar との併用",
    dayTime: "日時",
    done: "完了",
  },
  zh: {
    basic: "基本用法",
    openNote:
      "设置 inline 后，时间列表会直接显示在页面中，无需通过输入框展开。",
    open: "内联显示",
    rangeLimitsNote: "时间范围不能跨越已占用的时间，但可以在其开始处结束。",
    rangeLimits: "范围限制与已占用时间",
    nightShift: "夜班工作时间",
    nightNote: "不晚于开始时间的结束时间会算作次日。",
    night: "跨夜时段",
    rangeNote: "修改开始时间时，结束时间会随之移动，保持时长不变。",
    start: "开始时间",
    empty: "未选择",
    kept: "隐藏清除按钮",
    keptNote: "设置 clearable={false} 后，已选时间可以更改，但无法清除。",
    limits: "范围与步长",
    limitsNote:
      "通过 min、max 和 step 设定可选列表，此处为 9:00 至 18:00 每 30 分钟一项。",
    taken: "不可选时间",
    takenNote: "unavailable 返回 true 的时间仍会显示在列表中，但无法选择。",
    inField: "在表单中使用",
    inFieldNote:
      "标签、说明、错误提示、name、required 和重置的用法与其他表单项一致。",
    reminder: "每日提醒",
    reminderHelp: "每个工作日在此时间发送",
    needTime: "请选择时间",
    save: "保存",
    clearIt: "重置",
    dayAndTime: "日期与时间",
    day: "日期",
    time: "时间",
    disabled: "禁用",
    langs: "语言",
    advice: "使用建议",
    adviceDo1: "使用符合日常规划习惯的步长，例如 15 或 30 分钟。",
    adviceDont1: "不要提供逐分钟的选项，列表过长会难以浏览。",
    adviceDo2: '需要选择开始和结束时间时，使用可保持时长的 mode="range"。',
    adviceDont2: "不要为同一个预约并排放置两个时间选择器。",
    end: "结束时间",
    range: "时间范围",
    meeting: "会议",
    booking: "会议室预订",
    to: "–",
    withCalendar: "搭配 Calendar 使用",
    dayTime: "日期与时间",
    done: "完成",
  },
  en: {
    basic: "Basic",
    openNote:
      "With inline, the time list stays open on the page without a trigger field.",
    open: "Inline display",
    rangeLimitsNote:
      "A range cannot span across an unavailable time, though it can end right where one begins.",
    rangeLimits: "Limits and unavailable times",
    nightShift: "Night shift hours",
    nightNote: "An end time at or before the start time falls on the next day.",
    night: "Overnight range",
    rangeNote:
      "Changing the start time shifts the end time so the duration stays the same.",
    start: "Start time",
    empty: "Empty",
    kept: "Without clear button",
    keptNote:
      "With clearable={false}, a chosen time can be changed but not removed.",
    limits: "Hours and steps",
    limitsNote:
      "min, max and step set the list: here every 30 minutes from 9:00 to 18:00.",
    taken: "Unavailable times",
    takenNote:
      "Times for which unavailable returns true stay in view but can’t be chosen.",
    inField: "In a form",
    inFieldNote:
      "Label, description, error, name, required and reset work as with any other field.",
    reminder: "Daily reminder",
    reminderHelp: "Sent on workdays at this time",
    needTime: "Choose a time",
    save: "Save",
    clearIt: "Reset",
    dayAndTime: "Date and time",
    day: "Date",
    time: "Time",
    disabled: "Disabled",
    langs: "Languages",
    advice: "Guidelines",
    adviceDo1: "Use steps people plan in, such as 15 or 30 minutes.",
    adviceDont1: "Don’t offer every minute; the list gets too long to scan.",
    adviceDo2:
      'Use mode="range" for a start and end time so the duration is preserved.',
    adviceDont2: "Don’t put two time pickers side by side for one appointment.",
    end: "End time",
    range: "Time range",
    meeting: "Meeting",
    booking: "Meeting room booking",
    to: "–",
    withCalendar: "With Calendar",
    dayTime: "Date and time",
    done: "Done",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label={t.start}
      value={time}
      onValueChange={setTime}
      style={{ width: 180 }}
    />
  );
}

function Empty() {
  const t = useTexts(texts);
  return <TimePicker label={t.start} style={{ width: 180 }} />;
}

function WithoutClear() {
  const t = useTexts(texts);
  return (
    <TimePicker
      label={t.start}
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}

function HoursAndSteps() {
  const t = useTexts(texts);
  return (
    <TimePicker
      label={t.start}
      min="09:00"
      max="18:00"
      step={30}
      defaultValue="13:30"
      style={{ width: 180 }}
    />
  );
}

function Unavailable() {
  const t = useTexts(texts);
  return (
    <TimePicker
      label={t.start}
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue="11:00"
      style={{ width: 180 }}
    />
  );
}

function InForm() {
  const t = useTexts(texts);
  return (
    <Form
      onFormSubmit={async () => {
        await new Promise((resolve) => {
          window.setTimeout(resolve, 900);
        });
      }}
      style={{ width: 280 }}
    >
      <Field
        name="reminder"
        validate={(time) => (time === "" ? t.needTime : null)}
      >
        <FieldLabel>{t.reminder}</FieldLabel>
        <TimePicker label={t.reminder} />
        <FieldMessage>{t.reminderHelp}</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          {t.clearIt}
        </Button>
        <FormSubmit>{t.save}</FormSubmit>
      </FormActions>
    </Form>
  );
}

function DateAndTime() {
  const t = useTexts(texts);
  return (
    <FormRow least={160} style={{ width: 400 }}>
      <Field>
        <FieldLabel>{t.day}</FieldLabel>
        <DatePicker label={t.day} defaultValue="2026-12-17" />
      </Field>
      <Field>
        <FieldLabel>{t.time}</FieldLabel>
        <TimePicker
          mode="range"
          label={t.time}
          defaultValue={{ start: "14:00", end: "15:00" }}
        />
      </Field>
    </FormRow>
  );
}

function Range() {
  const t = useTexts(texts);
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      mode="range"
      label={t.meeting}
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}

function PastMidnight() {
  const t = useTexts(texts);
  return (
    <TimePicker
      mode="range"
      label={t.nightShift}
      defaultValue={{ start: "22:00", end: "06:00" }}
      style={{ width: 220 }}
    />
  );
}

function OpenTimes() {
  const t = useTexts(texts);
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      inline
      mode="range"
      label={t.meeting}
      value={range}
      onValueChange={setRange}
    />
  );
}

function RangeWithLimits() {
  const t = useTexts(texts);
  return (
    <TimePicker
      mode="range"
      label={t.booking}
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue={{ start: "10:00", end: "11:00" }}
      style={{ width: 220 }}
    />
  );
}

function WithCalendar() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const [day, setDay] = useState("2026-12-17");
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  const place = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const isPhone = useNarrow(600);
  const date = parseIso(day);
  const written = date
    ? formatDate(new Date(date.year, date.month, date.day).getTime(), locale)
    : "";
  const field = {
    "aria-label": t.dayTime,
    className: fieldTriggerClass("regular"),
    style: { width: 260 },
    children: (
      <>
        <span className="ui-tabular">
          {written} {range.start}
          {t.to}
          {range.end}
        </span>
        <Icon icon={CalendarClock} />
      </>
    ),
  };
  const days = (
    <Calendar
      value={day}
      onValueChange={setDay}
      clearable={false}
      style={{ width: isPhone ? "100%" : 252, padding: 0 }}
    />
  );
  const times = (
    <TimePicker
      inline
      mode="range"
      label={t.time}
      value={range}
      onValueChange={setRange}
      style={{
        flex: "1 1 0",
        minHeight: 0,
        width: isPhone ? "100%" : undefined,
      }}
    />
  );
  if (isPhone)
    return (
      <Drawer side="bottom" open={open} onOpenChange={setOpen}>
        <DrawerTrigger {...field} />
        <DrawerContent aria-label={t.dayTime} style={{ height: "100%" }}>
          {days}
          {times}
          <DrawerClose render={<Button tone="primary" />}>{t.done}</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...field} />
      <PopoverContent
        align="start"
        aria-label={t.dayTime}
        initialFocus={place}
        className="ui-encloses"
        style={
          {
            "--enclosed-height": "28px",
            "--enclosed-inset": "var(--space-6)",
            padding: "var(--enclosed-inset)",
            borderRadius: "var(--enclosing-radius)",
          } as CSSProperties
        }
      >
        <div
          ref={place}
          tabIndex={-1}
          style={{ display: "flex", gap: "var(--space-8)", outline: "none" }}
        >
          {days}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "var(--space-4)",
            }}
          >
            {times}
            <PopoverClose render={<Button tone="primary" size="compact" />}>
              {t.done}
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <TimePicker
      disabled
      label={t.start}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}

function Languages() {
  const t = useTexts(texts);
  const night = { start: "22:00", end: "06:00" };
  return (
    <Variants by="locale" wide>
      <TimePicker
        mode="range"
        locale="en"
        label={t.meeting}
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ja"
        label={t.meeting}
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh"
        label={t.meeting}
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label={t.meeting}
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ko"
        label={t.meeting}
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="fr"
        label={t.meeting}
        defaultValue={night}
      />
    </Variants>
  );
}

const narrow = { width: 180 } as const;

export default function TimePickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.range} note={t.rangeNote} of={Range} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.kept} note={t.keptNote} of={WithoutClear} />
      <Example title={t.limits} note={t.limitsNote} of={HoursAndSteps} />
      <Example title={t.taken} note={t.takenNote} of={Unavailable} />
      <Example
        title={t.rangeLimits}
        note={t.rangeLimitsNote}
        of={RangeWithLimits}
      />
      <Example title={t.night} note={t.nightNote} of={PastMidnight} />
      <Example title={t.open} note={t.openNote} of={OpenTimes} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.langs} of={Languages} />
      <Example title={t.dayAndTime} of={DateAndTime} />
      <Example title={t.withCalendar} of={WithCalendar} />
      <Example title={t.inField} note={t.inFieldNote} of={InForm} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo1}>
          <TimePicker label={t.start} defaultValue="09:30" style={narrow} />
        </DemoDo>
        <DemoDont note={t.adviceDont1}>
          <TimePicker
            label={t.start}
            step={1}
            defaultValue="09:37"
            style={narrow}
          />
        </DemoDont>
        <DemoDo note={t.adviceDo2}>
          <TimePicker
            mode="range"
            label={t.meeting}
            defaultValue={{ start: "10:00", end: "11:30" }}
            style={{ width: 220 }}
          />
        </DemoDo>
        <DemoDont note={t.adviceDont2}>
          <FormRow least={110} style={{ width: 260 }}>
            <Field>
              <FieldLabel>{t.start}</FieldLabel>
              <TimePicker label={t.start} defaultValue="10:00" />
            </Field>
            <Field>
              <FieldLabel>{t.end}</FieldLabel>
              <TimePicker label={t.end} defaultValue="11:30" />
            </Field>
          </FormRow>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
