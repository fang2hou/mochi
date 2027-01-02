var e={texts:{range:`시간 범위`,meeting:`회의`,booking:`회의실 예약`,to:`~`,withCalendar:`Calendar와 함께 사용`,dayTime:`날짜 및 시간`,done:`완료`,basic:`기본`,openNote:`inline을 사용하면 입력 필드 없이 시간 목록이 페이지에 바로 표시됩니다.`,open:`인라인 표시`,rangeLimitsNote:`예약된 시간을 가로질러 선택할 수는 없지만, 예약이 시작되는 시각에 종료할 수는 있습니다.`,rangeLimits:`범위 제한과 예약된 시간`,nightShift:`야간 근무 시간`,nightNote:`종료 시간이 시작 시간보다 늦지 않으면 다음 날로 처리됩니다.`,night:`자정을 넘기는 시간`,rangeNote:`시작 시간을 변경하면 소요 시간을 유지한 채 종료 시간도 함께 이동합니다.`,start:`시작 시간`,empty:`비어 있는 상태`,kept:`지우기 버튼 숨김`,keptNote:`clearable={false}로 설정하면 선택한 시간을 바꿀 수는 있지만 지울 수는 없습니다.`,limits:`범위와 간격`,limitsNote:`min, max, step으로 목록을 정하며, 여기서는 9:00부터 18:00까지 30분 간격으로 표시됩니다.`,taken:`선택 불가 시간`,takenNote:`unavailable이 true를 반환하는 시간은 목록에 보이지만 선택할 수 없습니다.`,inField:`폼에서 사용`,inFieldNote:`레이블, 설명, 오류, name, required 및 초기화는 다른 입력란과 똑같이 동작합니다.`,reminder:`매일 알림`,reminderHelp:`평일마다 이 시간에 알림을 보냅니다`,needTime:`시간을 선택해 주세요`,save:`저장`,clearIt:`초기화`,dayAndTime:`날짜와 시간`,day:`날짜`,time:`시간`,disabled:`비활성화`,langs:`다국어 표기`,advice:`사용 팁`,adviceDo1:`15분이나 30분처럼 일정을 잡을 때 자주 쓰는 간격을 사용합니다.`,adviceDont1:`1분 단위로 제공하면 목록이 너무 길어져 한눈에 훑어보기 어렵습니다.`,adviceDo2:`시작 시간과 종료 시간을 함께 선택할 때는 소요 시간을 유지하는 mode="range"를 사용합니다.`,adviceDont2:`하나의 일정에 두 개의 시간 선택 입력란을 나란히 두지 않습니다.`,end:`종료 시간`},code:{basic:`import { useState } from "react";
import { TimePicker } from "./ui/time-picker";

export function Basic() {
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label="시작 시간"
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
      label="회의"
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}`,empty:`import { TimePicker } from "./ui/time-picker";

export function Empty() {
  return <TimePicker label="시작 시간" style={{ width: 180 }} />;
}`,"without-clear":`import { TimePicker } from "./ui/time-picker";

export function WithoutClear() {
  return (
    <TimePicker
      label="시작 시간"
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,"hours-and-steps":`import { TimePicker } from "./ui/time-picker";

export function HoursAndSteps() {
  return (
    <TimePicker
      label="시작 시간"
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
      label="시작 시간"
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
      label="회의실 예약"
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
      label="야간 근무 시간"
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
      label="회의"
      value={range}
      onValueChange={setRange}
    />
  );
}`,disabled:`import { TimePicker } from "./ui/time-picker";

export function Disabled() {
  return (
    <TimePicker
      disabled
      label="시작 시간"
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,languages:`import { TimePicker } from "./ui/time-picker";

export function Languages() {
  const night = { start: "22:00", end: "06:00" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <TimePicker mode="range" locale="en" label="회의" defaultValue={night} />
      <TimePicker mode="range" locale="ja" label="회의" defaultValue={night} />
      <TimePicker mode="range" locale="zh" label="회의" defaultValue={night} />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label="회의"
        defaultValue={night}
      />
      <TimePicker mode="range" locale="ko" label="회의" defaultValue={night} />
      <TimePicker mode="range" locale="fr" label="회의" defaultValue={night} />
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
        <FieldLabel>날짜</FieldLabel>
        <DatePicker label="날짜" defaultValue="2026-12-17" />
      </Field>
      <Field>
        <FieldLabel>시간</FieldLabel>
        <TimePicker
          mode="range"
          label="시간"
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
    "aria-label": "날짜 및 시간",
    className: fieldTriggerClass("regular"),
    style: { width: 260 },
    children: (
      <>
        <span className="ui-tabular">
          {written} {range.start}~{range.end}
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
      label="시간"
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
        <DrawerContent aria-label="날짜 및 시간" style={{ height: "100%" }}>
          {days}
          {times}
          <DrawerClose render={<Button tone="primary" />}>완료</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...field} />
      <PopoverContent
        align="start"
        aria-label="날짜 및 시간"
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
              완료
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
        validate={(time) => (time === "" ? "시간을 선택해 주세요" : null)}
      >
        <FieldLabel>매일 알림</FieldLabel>
        <TimePicker label="매일 알림" />
        <FieldMessage>평일마다 이 시간에 알림을 보냅니다</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          초기화
        </Button>
        <FormSubmit>저장</FormSubmit>
      </FormActions>
    </Form>
  );
}`}};export{e as default};