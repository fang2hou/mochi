var e={texts:{basic:`여러 사람의 빈 시간 찾기`,basicNote:`칸을 누르거나 드래그해 시간을 고르고, 선택한 블록을 끌거나 방향키로 15분씩 옮길 수 있습니다.`,length:`회의 시간 길이`,lengthNote:`minutes 동안 전원이 비어 있는 구간만 열립니다. 회의가 짧아지면 고를 수 있는 시간도 늘어납니다.`,zone:`다른 시간대에 있는 참석자`,zoneNote:`zone을 지정하면 보조 시간축과 심야 구간이 표시됩니다. 근무 시간 외 구간은 away로 표시하세요.`,loading:`캘린더 불러오는 중`,loadingNote:`loading 상태인 참석자는 일정을 다 불러올 때까지 가능 여부 계산에서 제외됩니다.`,read:`읽기 전용`,readNote:`onValueChange를 넘기지 않으면 시간을 선택할 수 없습니다.`,minutes:`소요 시간`,half:`30분`,hour:`1시간`,anna:`지훈`,ben:`민수`,far:`현우`,farPlace:`베를린`},code:{"for-several":`import { useState } from "react";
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
        { id: "grace", name: "지훈", busy: grace },
        { id: "daniel", name: "민수", busy: daniel },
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
        label="소요 시간"
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: "30분" },
          { value: "60", label: "1시간" },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: "지훈", busy: grace },
          { id: "daniel", name: "민수", busy: daniel },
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
    { id: "grace", name: "지훈", busy: grace },
    {
      id: "mateo",
      name: "현우",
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
      zone={{ label: "베를린", offset: -180 }}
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
        { id: "grace", name: "지훈", busy: grace },
        { id: "daniel", name: "민수", busy: [], loading: true },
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
        { id: "grace", name: "지훈", busy: grace },
        { id: "daniel", name: "민수", busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}`}};export{e as default};