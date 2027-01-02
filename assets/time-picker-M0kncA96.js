var e={texts:{range:`時間範圍`,meeting:`會議`,booking:`會議室預約`,to:`–`,withCalendar:`搭配 Calendar 使用`,dayTime:`日期與時間`,done:`完成`,basic:`基本用法`,openNote:`設定 inline 後，時間清單會直接顯示在頁面中，無需透過輸入框展開。`,open:`內嵌顯示`,rangeLimitsNote:`時間範圍不能跨越已佔用的時間，但可以在該時段開始處結束。`,rangeLimits:`範圍限制與已佔用時間`,nightShift:`夜班工作時間`,nightNote:`不晚於開始時間的結束時間會視為隔天。`,night:`跨夜時段`,rangeNote:`變更開始時間時，結束時間會連動調整，保持時長不變。`,start:`開始時間`,empty:`未選取狀態`,kept:`隱藏清除按鈕`,keptNote:`設定 clearable={false} 後，已選時間可以變更，但無法清除。`,limits:`範圍與間隔`,limitsNote:`透過 min、max 與 step 設定可選清單，此處為 9:00 至 18:00 每 30 分鐘一項。`,taken:`不可選時間`,takenNote:`unavailable 回傳 true 的時間仍會顯示在清單中，但無法選取。`,inField:`在表單中使用`,inFieldNote:`標籤、說明、錯誤訊息、name、required 與重設的用法與其他表單欄位相同。`,reminder:`每日提醒`,reminderHelp:`每個工作日於此時間發送`,needTime:`請選擇時間`,save:`儲存`,clearIt:`重設`,dayAndTime:`日期與時間`,day:`日期`,time:`時間`,disabled:`停用`,langs:`多語言格式`,advice:`使用建議`,adviceDo1:`使用符合日常規劃習慣的間隔，例如 15 或 30 分鐘。`,adviceDont1:`不要提供逐分鐘的選項，清單過長會難以瀏覽。`,adviceDo2:`需要選擇開始與結束時間時，使用可保持時長的 mode="range"。`,adviceDont2:`不要為同一個預約並排放置兩個時間選擇器。`,end:`結束時間`},code:{basic:`import { useState } from "react";
import { TimePicker } from "./ui/time-picker";

export function Basic() {
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label="開始時間"
      value={time}
      onValueChange={setTime}
      style={{ width: 180 }}
    />
  );
}`,range:`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function Range() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      mode="range"
      label="會議"
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}`,empty:`import { TimePicker } from "./ui/time-picker";

export function Empty() {
  return <TimePicker label="開始時間" style={{ width: 180 }} />;
}`,"without-clear":`import { TimePicker } from "./ui/time-picker";

export function WithoutClear() {
  return (
    <TimePicker
      label="開始時間"
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,"hours-and-steps":`import { TimePicker } from "./ui/time-picker";

export function HoursAndSteps() {
  return (
    <TimePicker
      label="開始時間"
      min="09:00"
      max="18:00"
      step={30}
      defaultValue="13:30"
      style={{ width: 180 }}
    />
  );
}`,unavailable:`import { TimePicker } from "./ui/time-picker";

export function Unavailable() {
  return (
    <TimePicker
      label="開始時間"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue="11:00"
      style={{ width: 180 }}
    />
  );
}`,"range-with-limits":`import { TimePicker } from "./ui/time-picker";

export function RangeWithLimits() {
  return (
    <TimePicker
      mode="range"
      label="會議室預約"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue={{ start: "10:00", end: "11:00" }}
      style={{ width: 220 }}
    />
  );
}`,"past-midnight":`import { TimePicker } from "./ui/time-picker";

export function PastMidnight() {
  return (
    <TimePicker
      mode="range"
      label="夜班工作時間"
      defaultValue={{ start: "22:00", end: "06:00" }}
      style={{ width: 220 }}
    />
  );
}`,"open-times":`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function OpenTimes() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      inline
      mode="range"
      label="會議"
      value={range}
      onValueChange={setRange}
    />
  );
}`,disabled:`import { TimePicker } from "./ui/time-picker";

export function Disabled() {
  return (
    <TimePicker
      disabled
      label="開始時間"
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,languages:`import { TimePicker } from "./ui/time-picker";

export function Languages() {
  const night = { start: "22:00", end: "06:00" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <TimePicker mode="range" locale="en" label="會議" defaultValue={night} />
      <TimePicker mode="range" locale="ja" label="會議" defaultValue={night} />
      <TimePicker mode="range" locale="zh" label="會議" defaultValue={night} />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label="會議"
        defaultValue={night}
      />
      <TimePicker mode="range" locale="ko" label="會議" defaultValue={night} />
      <TimePicker mode="range" locale="fr" label="會議" defaultValue={night} />
    </div>
  );
}`,"date-and-time":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { FormRow } from "./ui/form";
import { TimePicker } from "./ui/time-picker";

export function DateAndTime() {
  return (
    <FormRow least={160} style={{ width: 400 }}>
      <Field>
        <FieldLabel>日期</FieldLabel>
        <DatePicker label="日期" defaultValue="2026-12-17" />
      </Field>
      <Field>
        <FieldLabel>時間</FieldLabel>
        <TimePicker
          mode="range"
          label="時間"
          defaultValue={{ start: "14:00", end: "15:00" }}
        />
      </Field>
    </FormRow>
  );
}`,"with-calendar":`import { CalendarClock } from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { parseIso } from "./ui/calendar-days";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./ui/drawer";
import { fieldTriggerClass } from "./ui/field-box";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { useNarrow } from "./ui/use-narrow";
import { formatDate } from "./ui/time-format";
import { type ClockRange, TimePicker } from "./ui/time-picker";
import { useUiLocale } from "./ui/ui-text";

export function WithCalendar() {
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
    "aria-label": "日期與時間",
    className: fieldTriggerClass("regular"),
    style: { width: 260 },
    children: (
      <>
        <span className="ui-tabular">
          {written} {range.start}–{range.end}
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
      label="時間"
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
        <DrawerContent aria-label="日期與時間" style={{ height: "100%" }}>
          {days}
          {times}
          <DrawerClose render={<Button tone="primary" />}>完成</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...field} />
      <PopoverContent
        align="start"
        aria-label="日期與時間"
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
              完成
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,"in-form":`import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { TimePicker } from "./ui/time-picker";

export function InForm() {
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
        validate={(time) => (time === "" ? "請選擇時間" : null)}
      >
        <FieldLabel>每日提醒</FieldLabel>
        <TimePicker label="每日提醒" />
        <FieldMessage>每個工作日於此時間發送</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          重設
        </Button>
        <FormSubmit>儲存</FormSubmit>
      </FormActions>
    </Form>
  );
}`}};export{e as default};