import { Handshake, Hotel, Plane, TrainFront, TramFront } from "lucide-react";
import { useState } from "react";
import { Alternatives } from "../../registry/ui/alternatives";
import { Button } from "../../registry/ui/button";
import { TripTimeline } from "../../registry/ui/trip-timeline";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "旅程タイムライン", zh: "行程时间轴", en: "Trip timeline" },
  group: "agents",
  order: 31,
};

export const texts = defineTexts({
  ja: {
    basic: "日帰りの旅程",
    basicNote:
      "各予定の高さは所要時間に比例します。startとendを渡すと、間の空き時間が自動で計算されます。",
    tight: "乗り継ぎ時間が短い場合",
    tightNote:
      "予定の間隔がtightMinutes未満になると線が細くなり、次の予定のwarningが表示されます。",
    choose: "その場で列車を変更する",
    chooseNote:
      "childrenに渡した内容は予定の下に展開されます。時刻が変わっても同じidを保てば、新しい位置へ移動します。",
    nights: "宿泊を含む2日間の旅程",
    nightsNote:
      "opensを指定すると、宿泊のように日をまたぐ予定をつなげて表示できます。",
    day: "1月20日（水）",
    nextDay: "1月21日（木）",
    out: "金沢行きの列車",
    outNote: "あおばね 122号",
    lateNote: "あおばね 126号",
    ride: "バスで白帆食品へ",
    meeting: "白帆食品で打ち合わせ",
    home: "東京行きの列車",
    homeNote: "あおばね 175号",
    flight: "羽田行きの便",
    flightNote: "マリンエア 208便、第1ターミナル",
    connection: "函館行きの便",
    connectionNote: "マリンエア 31便、第2ターミナル",
    warning: "ターミナル間の移動だけでも徒歩15分かかります。",
    other: "後の便を見る",
    trains: "金沢行きの列車",
    earlier: "30分早い",
    later: "30分遅い",
    same: "同額",
    price: "¥14,200",
    hotel: "ホテル湊テラス",
    hotelNote: "朝食付き",
    hotelPrice: "¥14,500",
    checkout: "チェックアウト",
  },
  zh: {
    basic: "单日行程",
    basicNote:
      "按实际耗时展示每一站，传入 start 和 end 后会自动推算中间的空档。",
    tight: "换乘时间紧张",
    tightNote:
      "两站间隔不足 tightMinutes 时连线会收窄，并显示下一站的 warning。",
    choose: "就地改选车次",
    chooseNote:
      "节点的 children 会在下方展开。修改时间时保留原 id，节点就会移到新位置。",
    nights: "跨夜两天行程",
    nightsNote: "设置 opens 后，住宿节点会跨过当天末尾延续到次日。",
    day: "1月20日 周三",
    nextDay: "1月21日 周四",
    out: "前往长沙的列车",
    outNote: "岭湘 122",
    lateNote: "岭湘 126",
    ride: "乘地铁前往澄湾食品",
    meeting: "在澄湾食品开会",
    home: "返回广州的列车",
    homeNote: "岭湘 175",
    flight: "飞往北京的航班",
    flightNote: "辰航 208，2 号航站楼",
    connection: "飞往哈尔滨的航班",
    connectionNote: "辰航 31，3 号航站楼",
    warning: "光换航站楼步行就要 15 分钟。",
    other: "查看后续航班",
    trains: "前往长沙的列车",
    earlier: "早 30 分钟",
    later: "晚 30 分钟",
    same: "价格相同",
    price: "¥316",
    hotel: "汀兰酒店",
    hotelNote: "含早餐",
    hotelPrice: "¥458",
    checkout: "退房",
  },
  en: {
    basic: "Single-day trip",
    basicNote:
      "Stop heights scale with duration, and gaps are calculated automatically from start and end.",
    tight: "Tight connections",
    tightNote:
      "Gaps shorter than tightMinutes pinch the timeline and surface the next stop’s warning.",
    choose: "Swapping a stop inline",
    chooseNote:
      "Pass inline options as children. Keep the stop’s id stable when its time changes so it moves to its new slot.",
    nights: "Overnight stays",
    nightsNote:
      "Set opens on an overnight stop so it spans past midnight into the next day.",
    day: "Wednesday, January 20",
    nextDay: "Thursday, January 21",
    out: "Train to Baltimore",
    outNote: "Northline 122",
    lateNote: "Northline 126",
    ride: "Light rail to Harbor Lane",
    meeting: "Meeting at Harbor Lane",
    home: "Train to New York",
    homeNote: "Northline 175",
    flight: "Flight to Boston",
    flightNote: "Seaway 208, Terminal B",
    connection: "Flight to Halifax",
    connectionNote: "Seaway 31, Terminal E",
    warning: "Changing terminals takes 15 minutes on foot.",
    other: "Show later flights",
    trains: "Train to Baltimore",
    earlier: "30 min earlier",
    later: "30 min later",
    same: "Same price",
    price: "$112",
    hotel: "Pier House",
    hotelNote: "Breakfast included",
    hotelPrice: "$198",
    checkout: "Check out",
  },
});

const wednesday = new Date(2027, 0, 20).getTime();
const thursday = new Date(2027, 0, 21).getTime();
const hour = 3_600_000;

function OneDay() {
  const t = useTexts(texts);
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: t.day,
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: t.out,
              note: t.outNote,
              price: t.price,
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: t.ride,
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: t.meeting,
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: t.home,
              note: t.homeNote,
              price: t.price,
            },
          ],
        },
      ]}
    />
  );
}

function TightChange() {
  const t = useTexts(texts);
  return (
    <TripTimeline
      style={{ width: 360 }}
      tightMinutes={45}
      days={[
        {
          id: "wednesday",
          label: t.day,
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: t.flight,
              note: t.flightNote,
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: t.connection,
              note: t.connectionNote,
              warning: (
                <>
                  {t.warning}
                  <Button tone="quiet" size="compact">
                    {t.other}
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}

function ChooseInPlace() {
  const t = useTexts(texts);
  const [train, setTrain] = useState("late");
  const isLate = train === "late";
  const leaves = wednesday + (isLate ? 10 : 9.5) * hour;
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: t.day,
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: t.out,
              note: isLate ? t.lateNote : t.outNote,
              price: t.price,
              children: (
                <Alternatives
                  label={t.trains}
                  value={train}
                  onValueChange={setTrain}
                  items={[
                    {
                      value: "early",
                      label: "09:30",
                      differences: [t.earlier, t.same],
                    },
                    {
                      value: "late",
                      label: "10:00",
                      differences: [t.later, t.same],
                    },
                  ]}
                />
              ),
            },
            {
              id: "ride",
              icon: TramFront,
              start: leaves + 2.5 * hour,
              end: leaves + 2.8 * hour,
              title: t.ride,
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: t.meeting,
              main: true,
            },
          ],
        },
      ]}
    />
  );
}

function OverNight() {
  const t = useTexts(texts);
  return (
    <TripTimeline
      style={{ width: 640 }}
      days={[
        {
          id: "wednesday",
          label: t.day,
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: t.meeting,
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: t.hotel,
              note: t.hotelNote,
              price: t.hotelPrice,
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: t.nextDay,
          start: thursday + 8 * hour,
          stops: [
            {
              id: "night",
              icon: Hotel,
              start: thursday + 8 * hour,
              end: thursday + 9.5 * hour,
              title: t.checkout,
              opens: "start",
            },
            {
              id: "home",
              icon: TrainFront,
              start: thursday + 10.5 * hour,
              end: thursday + 13 * hour,
              title: t.home,
              note: t.homeNote,
              price: t.price,
            },
          ],
        },
      ]}
    />
  );
}

export default function TripTimelineDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={OneDay} />
      <Example title={t.choose} note={t.chooseNote} of={ChooseInPlace} />
      <Example title={t.tight} note={t.tightNote} of={TightChange} />
      <Example title={t.nights} note={t.nightsNote} of={OverNight} />
    </Examples>
  );
}
