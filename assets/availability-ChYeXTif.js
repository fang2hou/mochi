import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,b as i,ko as a,qi as o,y as s}from"./index-BQNLF7kw.js";import{t as c}from"./availability-T7lBXk5z.js";var l=e(n(),1),u=t(),d={title:{ja:`空き状況`,zh:`空闲时段`,en:`Availability`},group:`time`},f=r({ja:{basic:`複数人の空き時間を見つける`,basicNote:`クリックやドラッグで時間を選べます。選択枠は15分単位で吸着し、ドラッグや矢印キーで動かせます。`,length:`会議の長さ`,lengthNote:`minutesの時間を通して全員が空いている枠だけを選べます。短い会議にすると選べる枠が増えます。`,zone:`時差のあるメンバーがいる場合`,zoneNote:`zoneで2つ目のタイムゾーンの時刻と深夜帯を表示し、awayで勤務時間外を示します。`,loading:`予定の読み込み中`,loadingNote:`loadingが付いた人は、読み込みが終わるまで空き判定から除外されます。`,read:`読み取り専用`,readNote:`onValueChangeを省略すると時間を選べなくなります。`,minutes:`所要時間`,half:`30分`,hour:`1時間`,anna:`鈴木`,ben:`高橋`,far:`渡辺`,farPlace:`ベルリン`},zh:{basic:`查找多人共同空闲`,basicNote:`点击、拖拽划选或拖动已选时段，自动按 15 分钟对齐，也支持方向键移动。`,length:`调整会议时长`,lengthNote:`只有连续空闲达到 minutes 的时段才可选，缩短时长会释放更多可选时间。`,zone:`跨时区成员`,zoneNote:`zone 会增加第二时区刻度并用深色标出夜间，工作时间以外用 away 标记。`,loading:`日历加载中`,loadingNote:`带有 loading 的成员在日历加载完成前暂不计入忙闲统计。`,read:`只读展示`,readNote:`不传 onValueChange 时不可点选时段。`,minutes:`时长`,half:`30 分钟`,hour:`1 小时`,anna:`周雯`,ben:`陈宇航`,far:`顾言`,farPlace:`柏林`},en:{basic:`Group availability`,basicNote:`Click a slot, drag across the grid, or drag the selection. Times snap to 15-minute steps and move with the arrow keys.`,length:`Meeting duration`,lengthNote:`Only slots where everyone is free for the full minutes duration can be selected.`,zone:`Second time zone`,zoneNote:`zone adds a second time column with overnight hours shaded. Mark hours outside the workday with away.`,loading:`Loading calendars`,loadingNote:`Attendees with loading set do not block any times until their calendar finishes loading.`,read:`Read-only`,readNote:`Omit onValueChange to disable selection.`,minutes:`Duration`,half:`30 min`,hour:`1 h`,anna:`Grace`,ben:`Daniel`,far:`Mateo`,farPlace:`SF`}},`availability.texts`),p=new Date(2027,0,25).getTime(),m=new Date(2027,0,26).getTime(),h=new Date(2027,0,27).getTime(),g=[p,m,h],_=36e5,v=[{start:p+9*_,end:p+11*_},{start:p+13*_,end:p+14.5*_},{start:m+10*_,end:m+12*_},{start:m+14.5*_,end:m+16*_},{start:h+9*_,end:h+10.5*_}],y=[{start:p+10*_,end:p+13*_},{start:p+15*_,end:p+17*_},{start:m+9*_,end:m+11*_},{start:m+12.5*_,end:m+14.5*_},{start:h+12*_,end:h+16*_}];function b(){let e=o(f),[t,n]=(0,l.useState)({start:m+16*_,end:m+17*_});return(0,u.jsx)(c,{style:{width:520},days:g,to:17,people:[{id:`grace`,name:e.anna,busy:v},{id:`daniel`,name:e.ben,busy:y}],value:t,onValueChange:n})}function x(){let e=o(f),[t,n]=(0,l.useState)(`60`),[r,i]=(0,l.useState)();return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:520},children:[(0,u.jsx)(a,{label:e.minutes,value:t,onValueChange:e=>{n(e),i(void 0)},options:[{value:`30`,label:e.half},{value:`60`,label:e.hour}],style:{justifySelf:`start`}}),(0,u.jsx)(c,{days:g,to:17,people:[{id:`grace`,name:e.anna,busy:v},{id:`daniel`,name:e.ben,busy:y}],minutes:Number(t),value:r,onValueChange:i})]})}function S(){let e=o(f),[t,n]=(0,l.useState)({start:m+16*_,end:m+17*_}),r=[{id:`grace`,name:e.anna,busy:v},{id:`mateo`,name:e.far,busy:[{start:p+9*_,end:p+11*_,away:!0},{start:m+9*_,end:m+11*_,away:!0},{start:h+9*_,end:h+11*_,away:!0},{start:p+16*_,end:p+17*_}]}];return(0,u.jsx)(c,{style:{width:520},days:g,to:17,people:r,zone:{label:e.farPlace,offset:-180},proposals:[{start:m+16*_,end:m+17*_},{start:h+13*_,end:h+14*_}],value:t,onValueChange:n})}function C(){let e=o(f);return(0,u.jsx)(c,{style:{width:520},days:g,to:17,people:[{id:`grace`,name:e.anna,busy:v},{id:`daniel`,name:e.ben,busy:[],loading:!0}]})}function w(){let e=o(f);return(0,u.jsx)(c,{style:{width:520},days:g,to:17,people:[{id:`grace`,name:e.anna,busy:v},{id:`daniel`,name:e.ben,busy:y}],value:{start:h+10.5*_,end:h+12*_}})}function T(){let e=o(f);return(0,u.jsxs)(i,{children:[(0,u.jsx)(s,{id:`for-several`,code:{ja:`import { useState } from "react";
import { Availability } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ForSeveral() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "鈴木", busy: grace },
        { id: "daniel", name: "高橋", busy: daniel },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,zh:`import { useState } from "react";
import { Availability } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ForSeveral() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "周雯", busy: grace },
        { id: "daniel", name: "陈宇航", busy: daniel },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,en:`import { useState } from "react";
import { Availability } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ForSeveral() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "Grace", busy: grace },
        { id: "daniel", name: "Daniel", busy: daniel },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,key:`availability.code.for-several`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:b}),(0,u.jsx)(s,{id:`by-length`,code:{ja:`import { useState } from "react";
import { Availability } from "./ui/availability";
import { SegmentedControl } from "./ui/segmented-control";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ByLength() {
  const [minutes, setMinutes] = useState("60");
  const [range, setRange] = useState<TimeRange>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 520 }}>
      <SegmentedControl
        label="所要時間"
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: "30分" },
          { value: "60", label: "1時間" },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: "鈴木", busy: grace },
          { id: "daniel", name: "高橋", busy: daniel },
        ]}
        minutes={Number(minutes)}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Availability } from "./ui/availability";
import { SegmentedControl } from "./ui/segmented-control";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ByLength() {
  const [minutes, setMinutes] = useState("60");
  const [range, setRange] = useState<TimeRange>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 520 }}>
      <SegmentedControl
        label="时长"
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: "30 分钟" },
          { value: "60", label: "1 小时" },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: "周雯", busy: grace },
          { id: "daniel", name: "陈宇航", busy: daniel },
        ]}
        minutes={Number(minutes)}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Availability } from "./ui/availability";
import { SegmentedControl } from "./ui/segmented-control";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ByLength() {
  const [minutes, setMinutes] = useState("60");
  const [range, setRange] = useState<TimeRange>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 520 }}>
      <SegmentedControl
        label="Duration"
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: "30 min" },
          { value: "60", label: "1 h" },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: "Grace", busy: grace },
          { id: "daniel", name: "Daniel", busy: daniel },
        ]}
        minutes={Number(minutes)}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}`,key:`availability.code.by-length`},needs:{parts:[`segmented-control`],packages:[]},title:e.length,note:e.lengthNote,of:x}),(0,u.jsx)(s,{id:`another-zone`,code:{ja:`import { useState } from "react";
import { Availability, type AvailabilityPerson } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function AnotherZone() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  const people: readonly AvailabilityPerson[] = [
    { id: "grace", name: "鈴木", busy: grace },
    {
      id: "mateo",
      name: "渡辺",
      busy: [
        { start: monday + 9 * hour, end: monday + 11 * hour, away: true },
        { start: tuesday + 9 * hour, end: tuesday + 11 * hour, away: true },
        { start: wednesday + 9 * hour, end: wednesday + 11 * hour, away: true },
        { start: monday + 16 * hour, end: monday + 17 * hour },
      ],
    },
  ];
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={people}
      zone={{ label: "ベルリン", offset: -180 }}
      proposals={[
        { start: tuesday + 16 * hour, end: tuesday + 17 * hour },
        { start: wednesday + 13 * hour, end: wednesday + 14 * hour },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,zh:`import { useState } from "react";
import { Availability, type AvailabilityPerson } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function AnotherZone() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  const people: readonly AvailabilityPerson[] = [
    { id: "grace", name: "周雯", busy: grace },
    {
      id: "mateo",
      name: "顾言",
      busy: [
        { start: monday + 9 * hour, end: monday + 11 * hour, away: true },
        { start: tuesday + 9 * hour, end: tuesday + 11 * hour, away: true },
        { start: wednesday + 9 * hour, end: wednesday + 11 * hour, away: true },
        { start: monday + 16 * hour, end: monday + 17 * hour },
      ],
    },
  ];
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={people}
      zone={{ label: "柏林", offset: -180 }}
      proposals={[
        { start: tuesday + 16 * hour, end: tuesday + 17 * hour },
        { start: wednesday + 13 * hour, end: wednesday + 14 * hour },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,en:`import { useState } from "react";
import { Availability, type AvailabilityPerson } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function AnotherZone() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  const people: readonly AvailabilityPerson[] = [
    { id: "grace", name: "Grace", busy: grace },
    {
      id: "mateo",
      name: "Mateo",
      busy: [
        { start: monday + 9 * hour, end: monday + 11 * hour, away: true },
        { start: tuesday + 9 * hour, end: tuesday + 11 * hour, away: true },
        { start: wednesday + 9 * hour, end: wednesday + 11 * hour, away: true },
        { start: monday + 16 * hour, end: monday + 17 * hour },
      ],
    },
  ];
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={people}
      zone={{ label: "SF", offset: -180 }}
      proposals={[
        { start: tuesday + 16 * hour, end: tuesday + 17 * hour },
        { start: wednesday + 13 * hour, end: wednesday + 14 * hour },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,key:`availability.code.another-zone`},needs:{parts:[],packages:[]},title:e.zone,note:e.zoneNote,of:S}),(0,u.jsx)(s,{id:`loading`,code:{ja:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function Loading() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "鈴木", busy: grace },
        { id: "daniel", name: "高橋", busy: [], loading: true },
      ]}
    />
  );
}`,zh:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function Loading() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "周雯", busy: grace },
        { id: "daniel", name: "陈宇航", busy: [], loading: true },
      ]}
    />
  );
}`,en:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function Loading() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "Grace", busy: grace },
        { id: "daniel", name: "Daniel", busy: [], loading: true },
      ]}
    />
  );
}`,key:`availability.code.loading`},needs:{parts:[],packages:[]},title:e.loading,note:e.loadingNote,of:C}),(0,u.jsx)(s,{id:`read-only`,code:{ja:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ReadOnly() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "鈴木", busy: grace },
        { id: "daniel", name: "高橋", busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}`,zh:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ReadOnly() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "周雯", busy: grace },
        { id: "daniel", name: "陈宇航", busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}`,en:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ReadOnly() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "Grace", busy: grace },
        { id: "daniel", name: "Daniel", busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}`,key:`availability.code.read-only`},needs:{parts:[],packages:[]},title:e.read,note:e.readNote,of:w})]})}export{T as default,d as meta,f as texts};