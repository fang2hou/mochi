var e={texts:{basic:`找出多人的共同空檔`,basicNote:`可點選、拖曳畫出或移動已選時段，皆以 15 分鐘為單位對齊，也能用方向鍵調整。`,length:`調整會議時長`,lengthNote:`只有連續空檔足以容納 minutes 的區段才能選取。`,zone:`跨時區成員`,zoneNote:`zone 會並列第二時區並以深色標示夜間，非上班時段則由 away 指定。`,loading:`行事曆載入中`,loadingNote:`標為 loading 的成員在載入完成前，暫不計入衝突判斷。`,read:`唯讀模式`,readNote:`未傳入 onValueChange 時無法選取時段。`,minutes:`時長`,half:`30 分鐘`,hour:`1 小時`,anna:`冠宇`,ben:`哲維`,far:`子軒`,farPlace:`柏林`},code:{"for-several":`import { useState } from "react";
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
        { id: "grace", name: "冠宇", busy: grace },
        { id: "daniel", name: "哲維", busy: daniel },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,"by-length":`import { useState } from "react";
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
        label="時長"
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: "30 分鐘" },
          { value: "60", label: "1 小時" },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: "冠宇", busy: grace },
          { id: "daniel", name: "哲維", busy: daniel },
        ]}
        minutes={Number(minutes)}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}`,"another-zone":`import { useState } from "react";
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
    { id: "grace", name: "冠宇", busy: grace },
    {
      id: "mateo",
      name: "子軒",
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
}`,loading:`import { Availability } from "./ui/availability";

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
        { id: "grace", name: "冠宇", busy: grace },
        { id: "daniel", name: "哲維", busy: [], loading: true },
      ]}
    />
  );
}`,"read-only":`import { Availability } from "./ui/availability";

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
        { id: "grace", name: "冠宇", busy: grace },
        { id: "daniel", name: "哲維", busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}`}};export{e as default};