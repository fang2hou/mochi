import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./calendar-clock-ChkOVQOk.js";import{Al as n,Au as r,Cn as i,Cs as a,E as o,Ja as s,Ji as c,Ka as l,Ld as u,Os as d,Sn as f,T as p,Ts as m,Ul as h,Ya as g,b as _,en as v,eo as y,et as b,la as x,qi as S,ro as C,v as w,wa as T,ws as ee,x as E,xn as D,y as O}from"./index-IO3qBKBs.js";import{t as k}from"./calendar-OOYMDLXH.js";import{t as A}from"./date-picker-CJ58Nw0h.js";import{i as j,n as M,r as N,t as P}from"./form-BGLvimrd.js";import{t as F}from"./time-picker-BEd0Dxce.js";var I=e(u(),1),L=r(),R={title:{ja:`時刻ピッカー`,zh:`时间选择器`,en:`Time picker`},group:`time`},z=c({ja:{basic:`基本`,openNote:`inline を指定すると、入力欄を使わずに時刻の一覧をページ内に直接表示します。`,open:`インライン表示`,rangeLimitsNote:`予約済みの時刻をまたぐことはできませんが、その開始時刻を終了時刻に選ぶことはできます。`,rangeLimits:`範囲の制限と予約済み時刻`,nightShift:`夜勤の勤務時間`,nightNote:`開始時刻以前の終了時刻は、翌日として扱われます。`,night:`日をまたぐ時間帯`,rangeNote:`開始時刻を変更すると、所要時間を保ったまま終了時刻も移動します。`,start:`開始時刻`,empty:`未選択`,kept:`クリアボタンなし`,keptNote:`clearable={false}を指定すると、選んだ時刻は変更できますが消去はできません。`,limits:`範囲と間隔`,limitsNote:`min、max、stepで選択肢が決まり、ここでは9:00から18:00まで30分刻みになります。`,taken:`選べない時刻`,takenNote:`unavailableがtrueを返す時刻は一覧に残りますが、選択はできません。`,inField:`フォームでの利用`,inFieldNote:`ラベル、説明、エラー、name、required、リセットは他の入力欄と同じように動作します。`,reminder:`毎日のリマインダー`,reminderHelp:`平日のこの時刻に通知します`,needTime:`時刻を選択してください`,save:`保存`,clearIt:`リセット`,dayAndTime:`日付と時刻`,day:`日付`,time:`時刻`,disabled:`無効`,langs:`多言語表示`,advice:`使い方のポイント`,adviceDo1:`15分や30分など、予定を立てやすい間隔にします。`,adviceDont1:`1分刻みにすると一覧が長くなり、探しにくくなります。`,adviceDo2:`開始時刻と終了時刻の入力には、所要時間を保つ mode="range" を使用します。`,adviceDont2:`1つの予定に対して時刻ピッカーを2つ並べて使わないでください。`,end:`終了時刻`,range:`時間帯`,meeting:`打ち合わせ`,booking:`会議室の予約`,to:`〜`,withCalendar:`Calendar との併用`,dayTime:`日時`,done:`完了`},zh:{basic:`基本用法`,openNote:`设置 inline 后，时间列表会直接显示在页面中，无需通过输入框展开。`,open:`内联显示`,rangeLimitsNote:`时间范围不能跨越已占用的时间，但可以在其开始处结束。`,rangeLimits:`范围限制与已占用时间`,nightShift:`夜班工作时间`,nightNote:`不晚于开始时间的结束时间会算作次日。`,night:`跨夜时段`,rangeNote:`修改开始时间时，结束时间会随之移动，保持时长不变。`,start:`开始时间`,empty:`未选择`,kept:`隐藏清除按钮`,keptNote:`设置 clearable={false} 后，已选时间可以更改，但无法清除。`,limits:`范围与步长`,limitsNote:`通过 min、max 和 step 设定可选列表，此处为 9:00 至 18:00 每 30 分钟一项。`,taken:`不可选时间`,takenNote:`unavailable 返回 true 的时间仍会显示在列表中，但无法选择。`,inField:`在表单中使用`,inFieldNote:`标签、说明、错误提示、name、required 和重置的用法与其他表单项一致。`,reminder:`每日提醒`,reminderHelp:`每个工作日在此时间发送`,needTime:`请选择时间`,save:`保存`,clearIt:`重置`,dayAndTime:`日期与时间`,day:`日期`,time:`时间`,disabled:`禁用`,langs:`语言`,advice:`使用建议`,adviceDo1:`使用符合日常规划习惯的步长，例如 15 或 30 分钟。`,adviceDont1:`不要提供逐分钟的选项，列表过长会难以浏览。`,adviceDo2:`需要选择开始和结束时间时，使用可保持时长的 mode="range"。`,adviceDont2:`不要为同一个预约并排放置两个时间选择器。`,end:`结束时间`,range:`时间范围`,meeting:`会议`,booking:`会议室预订`,to:`–`,withCalendar:`搭配 Calendar 使用`,dayTime:`日期与时间`,done:`完成`},en:{basic:`Basic`,openNote:`With inline, the time list stays open on the page without a trigger field.`,open:`Inline display`,rangeLimitsNote:`A range cannot span across an unavailable time, though it can end right where one begins.`,rangeLimits:`Limits and unavailable times`,nightShift:`Night shift hours`,nightNote:`An end time at or before the start time falls on the next day.`,night:`Overnight range`,rangeNote:`Changing the start time shifts the end time so the duration stays the same.`,start:`Start time`,empty:`Empty`,kept:`Without clear button`,keptNote:`With clearable={false}, a chosen time can be changed but not removed.`,limits:`Hours and steps`,limitsNote:`min, max and step set the list: here every 30 minutes from 9:00 to 18:00.`,taken:`Unavailable times`,takenNote:`Times for which unavailable returns true stay in view but can’t be chosen.`,inField:`In a form`,inFieldNote:`Label, description, error, name, required and reset work as with any other field.`,reminder:`Daily reminder`,reminderHelp:`Sent on workdays at this time`,needTime:`Choose a time`,save:`Save`,clearIt:`Reset`,dayAndTime:`Date and time`,day:`Date`,time:`Time`,disabled:`Disabled`,langs:`Languages`,advice:`Guidelines`,adviceDo1:`Use steps people plan in, such as 15 or 30 minutes.`,adviceDont1:`Don’t offer every minute; the list gets too long to scan.`,adviceDo2:`Use mode="range" for a start and end time so the duration is preserved.`,adviceDont2:`Don’t put two time pickers side by side for one appointment.`,end:`End time`,range:`Time range`,meeting:`Meeting`,booking:`Meeting room booking`,to:`–`,withCalendar:`With Calendar`,dayTime:`Date and time`,done:`Done`}},`time-picker.texts`);function B(){let e=S(z),[t,n]=(0,I.useState)(`09:30`);return(0,L.jsx)(F,{label:e.start,value:t,onValueChange:n,style:{width:180}})}function V(){let e=S(z);return(0,L.jsx)(F,{label:e.start,style:{width:180}})}function H(){let e=S(z);return(0,L.jsx)(F,{label:e.start,clearable:!1,defaultValue:`09:30`,style:{width:180}})}function U(){let e=S(z);return(0,L.jsx)(F,{label:e.start,min:`09:00`,max:`18:00`,step:30,defaultValue:`13:30`,style:{width:180}})}function W(){let e=S(z);return(0,L.jsx)(F,{label:e.start,min:`09:00`,max:`18:00`,step:30,unavailable:e=>e>=`12:00`&&e<`13:00`,defaultValue:`11:00`,style:{width:180}})}function G(){let e=S(z);return(0,L.jsxs)(P,{onFormSubmit:async()=>{await new Promise(e=>{window.setTimeout(e,900)})},style:{width:280},children:[(0,L.jsxs)(D,{name:`reminder`,validate:t=>t===``?e.needTime:null,children:[(0,L.jsx)(f,{children:e.reminder}),(0,L.jsx)(F,{label:e.reminder}),(0,L.jsx)(i,{children:e.reminderHelp})]}),(0,L.jsxs)(M,{children:[(0,L.jsx)(h,{tone:`ghost`,type:`reset`,children:e.clearIt}),(0,L.jsx)(j,{children:e.save})]})]})}function K(){let e=S(z);return(0,L.jsxs)(N,{least:160,style:{width:400},children:[(0,L.jsxs)(D,{children:[(0,L.jsx)(f,{children:e.day}),(0,L.jsx)(A,{label:e.day,defaultValue:`2026-12-17`})]}),(0,L.jsxs)(D,{children:[(0,L.jsx)(f,{children:e.time}),(0,L.jsx)(F,{mode:`range`,label:e.time,defaultValue:{start:`14:00`,end:`15:00`}})]})]})}function q(){let e=S(z),[t,n]=(0,I.useState)({start:`10:00`,end:`11:30`});return(0,L.jsx)(F,{mode:`range`,label:e.meeting,value:t,onValueChange:n,style:{width:220}})}function J(){let e=S(z);return(0,L.jsx)(F,{mode:`range`,label:e.nightShift,defaultValue:{start:`22:00`,end:`06:00`},style:{width:220}})}function Y(){let e=S(z),[t,n]=(0,I.useState)({start:`10:00`,end:`11:30`});return(0,L.jsx)(F,{inline:!0,mode:`range`,label:e.meeting,value:t,onValueChange:n})}function X(){let e=S(z);return(0,L.jsx)(F,{mode:`range`,label:e.booking,min:`09:00`,max:`18:00`,step:30,unavailable:e=>e>=`12:00`&&e<`13:00`,defaultValue:{start:`10:00`,end:`11:00`},style:{width:220}})}function Z(){let e=S(z),r=C(),[i,o]=(0,I.useState)(`2026-12-17`),[c,u]=(0,I.useState)({start:`10:00`,end:`11:30`}),f=(0,I.useRef)(null),[p,_]=(0,I.useState)(!1),w=x(600),E=b(i),D=E?v(new Date(E.year,E.month,E.day).getTime(),r):``,O={"aria-label":e.dayTime,className:T(`regular`),style:{width:260},children:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`span`,{className:`ui-tabular`,children:[D,` `,c.start,e.to,c.end]}),(0,L.jsx)(n,{icon:t})]})},A=(0,L.jsx)(k,{value:i,onValueChange:o,clearable:!1,style:{width:w?`100%`:252,padding:0}}),j=(0,L.jsx)(F,{inline:!0,mode:`range`,label:e.time,value:c,onValueChange:u,style:{flex:`1 1 0`,minHeight:0,width:w?`100%`:void 0}});return w?(0,L.jsxs)(l,{side:`bottom`,open:p,onOpenChange:_,children:[(0,L.jsx)(y,{...O}),(0,L.jsxs)(g,{"aria-label":e.dayTime,style:{height:`100%`},children:[A,j,(0,L.jsx)(s,{render:(0,L.jsx)(h,{tone:`primary`}),children:e.done})]})]}):(0,L.jsxs)(a,{open:p,onOpenChange:_,children:[(0,L.jsx)(d,{...O}),(0,L.jsx)(m,{align:`start`,"aria-label":e.dayTime,initialFocus:f,className:`ui-encloses`,style:{"--enclosed-height":`28px`,"--enclosed-inset":`var(--space-6)`,padding:`var(--enclosed-inset)`,borderRadius:`var(--enclosing-radius)`},children:(0,L.jsxs)(`div`,{ref:f,tabIndex:-1,style:{display:`flex`,gap:`var(--space-8)`,outline:`none`},children:[A,(0,L.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`flex-end`,gap:`var(--space-4)`},children:[j,(0,L.jsx)(ee,{render:(0,L.jsx)(h,{tone:`primary`,size:`compact`}),children:e.done})]})]})})]})}function Q(){let e=S(z);return(0,L.jsx)(F,{disabled:!0,label:e.start,defaultValue:`09:30`,style:{width:180}})}function te(){let e=S(z),t={start:`22:00`,end:`06:00`};return(0,L.jsxs)(E,{by:`locale`,wide:!0,children:[(0,L.jsx)(F,{mode:`range`,locale:`en`,label:e.meeting,defaultValue:t}),(0,L.jsx)(F,{mode:`range`,locale:`ja`,label:e.meeting,defaultValue:t}),(0,L.jsx)(F,{mode:`range`,locale:`zh`,label:e.meeting,defaultValue:t}),(0,L.jsx)(F,{mode:`range`,locale:`zh-Hant`,label:e.meeting,defaultValue:t}),(0,L.jsx)(F,{mode:`range`,locale:`ko`,label:e.meeting,defaultValue:t}),(0,L.jsx)(F,{mode:`range`,locale:`fr`,label:e.meeting,defaultValue:t})]})}var $={width:180};function ne(){let e=S(z);return(0,L.jsxs)(_,{children:[(0,L.jsx)(O,{id:`basic`,code:{ja:`import { useState } from "react";
import { TimePicker } from "./ui/time-picker";

export function Basic() {
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label="開始時刻"
      value={time}
      onValueChange={setTime}
      style={{ width: 180 }}
    />
  );
}`,zh:`import { useState } from "react";
import { TimePicker } from "./ui/time-picker";

export function Basic() {
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label="开始时间"
      value={time}
      onValueChange={setTime}
      style={{ width: 180 }}
    />
  );
}`,en:`import { useState } from "react";
import { TimePicker } from "./ui/time-picker";

export function Basic() {
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label="Start time"
      value={time}
      onValueChange={setTime}
      style={{ width: 180 }}
    />
  );
}`,key:`time-picker.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:B}),(0,L.jsx)(O,{id:`range`,code:{ja:`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function Range() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      mode="range"
      label="打ち合わせ"
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}`,zh:`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function Range() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      mode="range"
      label="会议"
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}`,en:`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function Range() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      mode="range"
      label="Meeting"
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}`,key:`time-picker.code.range`},needs:{parts:[],packages:[]},title:e.range,note:e.rangeNote,of:q}),(0,L.jsx)(O,{id:`empty`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function Empty() {
  return <TimePicker label="開始時刻" style={{ width: 180 }} />;
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function Empty() {
  return <TimePicker label="开始时间" style={{ width: 180 }} />;
}`,en:`import { TimePicker } from "./ui/time-picker";

export function Empty() {
  return <TimePicker label="Start time" style={{ width: 180 }} />;
}`,key:`time-picker.code.empty`},needs:{parts:[],packages:[]},title:e.empty,of:V}),(0,L.jsx)(O,{id:`without-clear`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function WithoutClear() {
  return (
    <TimePicker
      label="開始時刻"
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function WithoutClear() {
  return (
    <TimePicker
      label="开始时间"
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function WithoutClear() {
  return (
    <TimePicker
      label="Start time"
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,key:`time-picker.code.without-clear`},needs:{parts:[],packages:[]},title:e.kept,note:e.keptNote,of:H}),(0,L.jsx)(O,{id:`hours-and-steps`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function HoursAndSteps() {
  return (
    <TimePicker
      label="開始時刻"
      min="09:00"
      max="18:00"
      step={30}
      defaultValue="13:30"
      style={{ width: 180 }}
    />
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function HoursAndSteps() {
  return (
    <TimePicker
      label="开始时间"
      min="09:00"
      max="18:00"
      step={30}
      defaultValue="13:30"
      style={{ width: 180 }}
    />
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function HoursAndSteps() {
  return (
    <TimePicker
      label="Start time"
      min="09:00"
      max="18:00"
      step={30}
      defaultValue="13:30"
      style={{ width: 180 }}
    />
  );
}`,key:`time-picker.code.hours-and-steps`},needs:{parts:[],packages:[]},title:e.limits,note:e.limitsNote,of:U}),(0,L.jsx)(O,{id:`unavailable`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function Unavailable() {
  return (
    <TimePicker
      label="開始時刻"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue="11:00"
      style={{ width: 180 }}
    />
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function Unavailable() {
  return (
    <TimePicker
      label="开始时间"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue="11:00"
      style={{ width: 180 }}
    />
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function Unavailable() {
  return (
    <TimePicker
      label="Start time"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue="11:00"
      style={{ width: 180 }}
    />
  );
}`,key:`time-picker.code.unavailable`},needs:{parts:[],packages:[]},title:e.taken,note:e.takenNote,of:W}),(0,L.jsx)(O,{id:`range-with-limits`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function RangeWithLimits() {
  return (
    <TimePicker
      mode="range"
      label="会議室の予約"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue={{ start: "10:00", end: "11:00" }}
      style={{ width: 220 }}
    />
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function RangeWithLimits() {
  return (
    <TimePicker
      mode="range"
      label="会议室预订"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue={{ start: "10:00", end: "11:00" }}
      style={{ width: 220 }}
    />
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function RangeWithLimits() {
  return (
    <TimePicker
      mode="range"
      label="Meeting room booking"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue={{ start: "10:00", end: "11:00" }}
      style={{ width: 220 }}
    />
  );
}`,key:`time-picker.code.range-with-limits`},needs:{parts:[],packages:[]},title:e.rangeLimits,note:e.rangeLimitsNote,of:X}),(0,L.jsx)(O,{id:`past-midnight`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function PastMidnight() {
  return (
    <TimePicker
      mode="range"
      label="夜勤の勤務時間"
      defaultValue={{ start: "22:00", end: "06:00" }}
      style={{ width: 220 }}
    />
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function PastMidnight() {
  return (
    <TimePicker
      mode="range"
      label="夜班工作时间"
      defaultValue={{ start: "22:00", end: "06:00" }}
      style={{ width: 220 }}
    />
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function PastMidnight() {
  return (
    <TimePicker
      mode="range"
      label="Night shift hours"
      defaultValue={{ start: "22:00", end: "06:00" }}
      style={{ width: 220 }}
    />
  );
}`,key:`time-picker.code.past-midnight`},needs:{parts:[],packages:[]},title:e.night,note:e.nightNote,of:J}),(0,L.jsx)(O,{id:`open-times`,code:{ja:`import { useState } from "react";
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
      label="打ち合わせ"
      value={range}
      onValueChange={setRange}
    />
  );
}`,zh:`import { useState } from "react";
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
      label="会议"
      value={range}
      onValueChange={setRange}
    />
  );
}`,en:`import { useState } from "react";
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
      label="Meeting"
      value={range}
      onValueChange={setRange}
    />
  );
}`,key:`time-picker.code.open-times`},needs:{parts:[],packages:[]},title:e.open,note:e.openNote,of:Y}),(0,L.jsx)(O,{id:`disabled`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function Disabled() {
  return (
    <TimePicker
      disabled
      label="開始時刻"
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function Disabled() {
  return (
    <TimePicker
      disabled
      label="开始时间"
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function Disabled() {
  return (
    <TimePicker
      disabled
      label="Start time"
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,key:`time-picker.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:Q}),(0,L.jsx)(O,{id:`languages`,code:{ja:`import { TimePicker } from "./ui/time-picker";

export function Languages() {
  const night = { start: "22:00", end: "06:00" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <TimePicker
        mode="range"
        locale="en"
        label="打ち合わせ"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ja"
        label="打ち合わせ"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh"
        label="打ち合わせ"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label="打ち合わせ"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ko"
        label="打ち合わせ"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="fr"
        label="打ち合わせ"
        defaultValue={night}
      />
    </div>
  );
}`,zh:`import { TimePicker } from "./ui/time-picker";

export function Languages() {
  const night = { start: "22:00", end: "06:00" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <TimePicker mode="range" locale="en" label="会议" defaultValue={night} />
      <TimePicker mode="range" locale="ja" label="会议" defaultValue={night} />
      <TimePicker mode="range" locale="zh" label="会议" defaultValue={night} />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label="会议"
        defaultValue={night}
      />
      <TimePicker mode="range" locale="ko" label="会议" defaultValue={night} />
      <TimePicker mode="range" locale="fr" label="会议" defaultValue={night} />
    </div>
  );
}`,en:`import { TimePicker } from "./ui/time-picker";

export function Languages() {
  const night = { start: "22:00", end: "06:00" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <TimePicker
        mode="range"
        locale="en"
        label="Meeting"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ja"
        label="Meeting"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh"
        label="Meeting"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label="Meeting"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ko"
        label="Meeting"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="fr"
        label="Meeting"
        defaultValue={night}
      />
    </div>
  );
}`,key:`time-picker.code.languages`},needs:{parts:[],packages:[]},title:e.langs,of:te}),(0,L.jsx)(O,{id:`date-and-time`,code:{ja:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { FormRow } from "./ui/form";
import { TimePicker } from "./ui/time-picker";

export function DateAndTime() {
  return (
    <FormRow least={160} style={{ width: 400 }}>
      <Field>
        <FieldLabel>日付</FieldLabel>
        <DatePicker label="日付" defaultValue="2026-12-17" />
      </Field>
      <Field>
        <FieldLabel>時刻</FieldLabel>
        <TimePicker
          mode="range"
          label="時刻"
          defaultValue={{ start: "14:00", end: "15:00" }}
        />
      </Field>
    </FormRow>
  );
}`,zh:`import { DatePicker } from "./ui/date-picker";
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
        <FieldLabel>时间</FieldLabel>
        <TimePicker
          mode="range"
          label="时间"
          defaultValue={{ start: "14:00", end: "15:00" }}
        />
      </Field>
    </FormRow>
  );
}`,en:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { FormRow } from "./ui/form";
import { TimePicker } from "./ui/time-picker";

export function DateAndTime() {
  return (
    <FormRow least={160} style={{ width: 400 }}>
      <Field>
        <FieldLabel>Date</FieldLabel>
        <DatePicker label="Date" defaultValue="2026-12-17" />
      </Field>
      <Field>
        <FieldLabel>Time</FieldLabel>
        <TimePicker
          mode="range"
          label="Time"
          defaultValue={{ start: "14:00", end: "15:00" }}
        />
      </Field>
    </FormRow>
  );
}`,key:`time-picker.code.date-and-time`},needs:{parts:[`date-picker`,`field`,`form`],packages:[]},title:e.dayAndTime,of:K}),(0,L.jsx)(O,{id:`with-calendar`,code:{ja:`import { CalendarClock } from "lucide-react";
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
    "aria-label": "日時",
    className: fieldTriggerClass("regular"),
    style: { width: 260 },
    children: (
      <>
        <span className="ui-tabular">
          {written} {range.start}〜{range.end}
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
      label="時刻"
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
        <DrawerContent aria-label="日時" style={{ height: "100%" }}>
          {days}
          {times}
          <DrawerClose render={<Button tone="primary" />}>完了</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...field} />
      <PopoverContent
        align="start"
        aria-label="日時"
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
              完了
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,zh:`import { CalendarClock } from "lucide-react";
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
    "aria-label": "日期与时间",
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
      label="时间"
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
        <DrawerContent aria-label="日期与时间" style={{ height: "100%" }}>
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
        aria-label="日期与时间"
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
}`,en:`import { CalendarClock } from "lucide-react";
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
    "aria-label": "Date and time",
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
      label="Time"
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
        <DrawerContent aria-label="Date and time" style={{ height: "100%" }}>
          {days}
          {times}
          <DrawerClose render={<Button tone="primary" />}>Done</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...field} />
      <PopoverContent
        align="start"
        aria-label="Date and time"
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
              Done
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,key:`time-picker.code.with-calendar`},needs:{parts:[`calendar`,`drawer`,`use-narrow`],packages:[]},title:e.withCalendar,of:Z}),(0,L.jsx)(O,{id:`in-form`,code:{ja:`import { Button } from "./ui/button";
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
        validate={(time) => (time === "" ? "時刻を選択してください" : null)}
      >
        <FieldLabel>毎日のリマインダー</FieldLabel>
        <TimePicker label="毎日のリマインダー" />
        <FieldMessage>平日のこの時刻に通知します</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          リセット
        </Button>
        <FormSubmit>保存</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { Button } from "./ui/button";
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
        validate={(time) => (time === "" ? "请选择时间" : null)}
      >
        <FieldLabel>每日提醒</FieldLabel>
        <TimePicker label="每日提醒" />
        <FieldMessage>每个工作日在此时间发送</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          重置
        </Button>
        <FormSubmit>保存</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { Button } from "./ui/button";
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
        validate={(time) => (time === "" ? "Choose a time" : null)}
      >
        <FieldLabel>Daily reminder</FieldLabel>
        <TimePicker label="Daily reminder" />
        <FieldMessage>Sent on workdays at this time</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          Reset
        </Button>
        <FormSubmit>Save</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`time-picker.code.in-form`},needs:{parts:[`field`,`form`],packages:[]},title:e.inField,note:e.inFieldNote,of:G}),(0,L.jsxs)(w,{title:e.advice,children:[(0,L.jsx)(p,{note:e.adviceDo1,children:(0,L.jsx)(F,{label:e.start,defaultValue:`09:30`,style:$})}),(0,L.jsx)(o,{note:e.adviceDont1,children:(0,L.jsx)(F,{label:e.start,step:1,defaultValue:`09:37`,style:$})}),(0,L.jsx)(p,{note:e.adviceDo2,children:(0,L.jsx)(F,{mode:`range`,label:e.meeting,defaultValue:{start:`10:00`,end:`11:30`},style:{width:220}})}),(0,L.jsx)(o,{note:e.adviceDont2,children:(0,L.jsxs)(N,{least:110,style:{width:260},children:[(0,L.jsxs)(D,{children:[(0,L.jsx)(f,{children:e.start}),(0,L.jsx)(F,{label:e.start,defaultValue:`10:00`})]}),(0,L.jsxs)(D,{children:[(0,L.jsx)(f,{children:e.end}),(0,L.jsx)(F,{label:e.end,defaultValue:`11:30`})]})]})})]})]})}export{ne as default,R as meta,z as texts};