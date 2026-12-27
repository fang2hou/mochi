import { useState } from "react";
import {
  Availability,
  type AvailabilityPerson,
} from "../../registry/ui/availability";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import type { TimeRange } from "../../registry/ui/time-slots";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "空き状況", zh: "空闲时段", en: "Availability" },
  group: "time",
  order: 6,
};

export const texts = defineTexts({
  ja: {
    basic: "複数人の空き時間を見つける",
    basicNote:
      "クリックやドラッグで時間を選べます。選択枠は15分単位で吸着し、ドラッグや矢印キーで動かせます。",
    length: "会議の長さ",
    lengthNote:
      "minutesの時間を通して全員が空いている枠だけを選べます。短い会議にすると選べる枠が増えます。",
    zone: "時差のあるメンバーがいる場合",
    zoneNote:
      "zoneで2つ目のタイムゾーンの時刻と深夜帯を表示し、awayで勤務時間外を示します。",
    loading: "予定の読み込み中",
    loadingNote:
      "loadingが付いた人は、読み込みが終わるまで空き判定から除外されます。",
    read: "読み取り専用",
    readNote: "onValueChangeを省略すると時間を選べなくなります。",
    minutes: "所要時間",
    half: "30分",
    hour: "1時間",
    anna: "鈴木",
    ben: "高橋",
    far: "渡辺",
    farPlace: "ベルリン",
  },
  zh: {
    basic: "查找多人共同空闲",
    basicNote:
      "点击、拖拽划选或拖动已选时段，自动按 15 分钟对齐，也支持方向键移动。",
    length: "调整会议时长",
    lengthNote:
      "只有连续空闲达到 minutes 的时段才可选，缩短时长会释放更多可选时间。",
    zone: "跨时区成员",
    zoneNote:
      "zone 会增加第二时区刻度并用深色标出夜间，工作时间以外用 away 标记。",
    loading: "日历加载中",
    loadingNote: "带有 loading 的成员在日历加载完成前暂不计入忙闲统计。",
    read: "只读展示",
    readNote: "不传 onValueChange 时不可点选时段。",
    minutes: "时长",
    half: "30 分钟",
    hour: "1 小时",
    anna: "周雯",
    ben: "陈宇航",
    far: "顾言",
    farPlace: "柏林",
  },
  en: {
    basic: "Group availability",
    basicNote:
      "Click a slot, drag across the grid, or drag the selection. Times snap to 15-minute steps and move with the arrow keys.",
    length: "Meeting duration",
    lengthNote:
      "Only slots where everyone is free for the full minutes duration can be selected.",
    zone: "Second time zone",
    zoneNote:
      "zone adds a second time column with overnight hours shaded. Mark hours outside the workday with away.",
    loading: "Loading calendars",
    loadingNote:
      "Attendees with loading set do not block any times until their calendar finishes loading.",
    read: "Read-only",
    readNote: "Omit onValueChange to disable selection.",
    minutes: "Duration",
    half: "30 min",
    hour: "1 h",
    anna: "Grace",
    ben: "Daniel",
    far: "Mateo",
    farPlace: "SF",
  },
});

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

function ForSeveral() {
  const t = useTexts(texts);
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
        { id: "grace", name: t.anna, busy: grace },
        { id: "daniel", name: t.ben, busy: daniel },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}

function ByLength() {
  const t = useTexts(texts);
  const [minutes, setMinutes] = useState("60");
  const [range, setRange] = useState<TimeRange>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 520 }}>
      <SegmentedControl
        label={t.minutes}
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: t.half },
          { value: "60", label: t.hour },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: t.anna, busy: grace },
          { id: "daniel", name: t.ben, busy: daniel },
        ]}
        minutes={Number(minutes)}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}

function AnotherZone() {
  const t = useTexts(texts);
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  const people: readonly AvailabilityPerson[] = [
    { id: "grace", name: t.anna, busy: grace },
    {
      id: "mateo",
      name: t.far,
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
      zone={{ label: t.farPlace, offset: -180 }}
      proposals={[
        { start: tuesday + 16 * hour, end: tuesday + 17 * hour },
        { start: wednesday + 13 * hour, end: wednesday + 14 * hour },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}

function Loading() {
  const t = useTexts(texts);
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: t.anna, busy: grace },
        { id: "daniel", name: t.ben, busy: [], loading: true },
      ]}
    />
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: t.anna, busy: grace },
        { id: "daniel", name: t.ben, busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}

export default function AvailabilityDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={ForSeveral} />
      <Example title={t.length} note={t.lengthNote} of={ByLength} />
      <Example title={t.zone} note={t.zoneNote} of={AnotherZone} />
      <Example title={t.loading} note={t.loadingNote} of={Loading} />
      <Example title={t.read} note={t.readNote} of={ReadOnly} />
    </Examples>
  );
}
