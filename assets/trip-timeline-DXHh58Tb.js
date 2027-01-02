var e={texts:{basic:`單日出差行程`,basicNote:`每段高度依實際時長繪製；未指定 start 與 end 時會自動依首尾推算，並算出中間的空檔。`,tight:`轉乘時間過短`,tightNote:`兩段間隔短於 tightMinutes 時軸線會收窄，並顯示下一站的 warning。`,choose:`原地更換班次`,chooseNote:`點擊項目可在下方展開 children；修改時間後只要保留原本的 id，就會移至新時段。`,nights:`跨夜兩日行程`,nightsNote:`設定 opens 可讓住宿區段延伸過午夜，銜接隔天行程。`,day:`1月20日 週三`,nextDay:`1月21日 週四`,out:`往高雄列車`,outNote:`南辰 122 次`,lateNote:`南辰 126 次`,ride:`搭捷運前往港灣食品`,meeting:`港灣食品會議`,home:`往台北列車`,homeNote:`南辰 175 次`,flight:`飛往香港班機`,flightNote:`海翼航空 208 班機，第一航廈`,connection:`飛往曼谷班機`,connectionNote:`海翼航空 31 班機，第二航廈`,warning:`光是換航廈步行就要 15 分鐘。`,other:`查看較晚班機`,trains:`往高雄列車`,earlier:`提早 30 分鐘`,later:`延後 30 分鐘`,same:`票價相同`,price:`NT$1,380`,hotel:`灣畔行旅`,hotelNote:`含早餐`,hotelPrice:`NT$3,800`,checkout:`退房`},code:{"one-day":`import { Handshake, TrainFront, TramFront } from "lucide-react";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function OneDay() {
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: "1月20日 週三",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: "往高雄列車",
              note: "南辰 122 次",
              price: "NT$1,380",
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: "搭捷運前往港灣食品",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "港灣食品會議",
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: "往台北列車",
              note: "南辰 175 次",
              price: "NT$1,380",
            },
          ],
        },
      ]}
    />
  );
}`,"choose-in-place":`import { Handshake, TrainFront, TramFront } from "lucide-react";
import { useState } from "react";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function ChooseInPlace() {
  const [train, setTrain] = useState("late");
  const isLate = train === "late";
  const leaves = wednesday + (isLate ? 10 : 9.5) * hour;
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: "1月20日 週三",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: "往高雄列車",
              note: isLate ? "南辰 126 次" : "南辰 122 次",
              price: "NT$1,380",
              children: (
                <RadioGroup
                  aria-label="往高雄列車"
                  value={train}
                  onValueChange={setTrain}
                >
                  <RadioTile
                    value="early"
                    differences={["提早 30 分鐘", "票價相同"]}
                  >
                    09:30
                  </RadioTile>
                  <RadioTile
                    value="late"
                    differences={["延後 30 分鐘", "票價相同"]}
                  >
                    10:00
                  </RadioTile>
                </RadioGroup>
              ),
            },
            {
              id: "ride",
              icon: TramFront,
              start: leaves + 2.5 * hour,
              end: leaves + 2.8 * hour,
              title: "搭捷運前往港灣食品",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: "港灣食品會議",
              main: true,
            },
          ],
        },
      ]}
    />
  );
}`,"tight-change":`import { Plane } from "lucide-react";
import { Button } from "./ui/button";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function TightChange() {
  return (
    <TripTimeline
      style={{ width: 360 }}
      tightMinutes={45}
      days={[
        {
          id: "wednesday",
          label: "1月20日 週三",
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: "飛往香港班機",
              note: "海翼航空 208 班機，第一航廈",
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: "飛往曼谷班機",
              note: "海翼航空 31 班機，第二航廈",
              warning: (
                <>
                  光是換航廈步行就要 15 分鐘。
                  <Button tone="quiet" size="compact">
                    查看較晚班機
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}`,"over-night":`import { Handshake, Hotel, TrainFront } from "lucide-react";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const thursday = new Date(2027, 0, 21).getTime();

const hour = 3_600_000;

export function OverNight() {
  return (
    <TripTimeline
      style={{ width: 640 }}
      days={[
        {
          id: "wednesday",
          label: "1月20日 週三",
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "港灣食品會議",
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: "灣畔行旅",
              note: "含早餐",
              price: "NT$3,800",
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: "1月21日 週四",
          start: thursday + 8 * hour,
          stops: [
            {
              id: "night",
              icon: Hotel,
              start: thursday + 8 * hour,
              end: thursday + 9.5 * hour,
              title: "退房",
              opens: "start",
            },
            {
              id: "home",
              icon: TrainFront,
              start: thursday + 10.5 * hour,
              end: thursday + 13 * hour,
              title: "往台北列車",
              note: "南辰 175 次",
              price: "NT$1,380",
            },
          ],
        },
      ]}
    />
  );
}`}};export{e as default};