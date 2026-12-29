import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { DatePicker } from "../../registry/ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "../../registry/ui/form";
import { TimePicker } from "../../registry/ui/time-picker";
import { TimeRangePicker } from "../../registry/ui/time-range-picker";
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
      "開始と終了を扱う場合は、所要時間を保てるTimeRangePickerを使います。",
    adviceDont2: "1つの予定に対して時刻ピッカーを2つ並べて使わないでください。",
    end: "終了時刻",
  },
  zh: {
    basic: "基本用法",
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
    adviceDo2: "需要开始和结束时间时，请使用 TimeRangePicker 以保持时长联动。",
    adviceDont2: "不要为同一个预约并排放置两个时间选择器。",
    end: "结束时间",
  },
  en: {
    basic: "Basic",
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
      "For a start and an end, use TimeRangePicker; it keeps the duration.",
    adviceDont2: "Don’t put two time pickers side by side for one appointment.",
    end: "End time",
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
        <TimePicker label={t.time} defaultValue="14:00" />
      </Field>
    </FormRow>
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
  return (
    <Variants by="locale" wide>
      <TimePicker locale="en" label={t.start} />
      <TimePicker locale="ja" label={t.start} />
      <TimePicker locale="zh" label={t.start} />
      <TimePicker locale="ko" label={t.start} />
      <TimePicker locale="fr" label={t.start} />
    </Variants>
  );
}

const nothing = () => undefined;
const narrow = { width: 180 } as const;
const meeting = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

export default function TimePickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.kept} note={t.keptNote} of={WithoutClear} />
      <Example title={t.limits} note={t.limitsNote} of={HoursAndSteps} />
      <Example title={t.taken} note={t.takenNote} of={Unavailable} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.langs} of={Languages} />
      <Example title={t.dayAndTime} of={DateAndTime} />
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
          <TimeRangePicker
            value={meeting}
            onValueChange={nothing}
            style={{ height: 180 }}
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
