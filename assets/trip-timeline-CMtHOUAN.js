import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,t as n}from"./trip-timeline-BvBvYRsD.js";import{t as r}from"./hotel-Ra1uImv1.js";import{t as i}from"./plane-BXlRkCC9.js";import{t as a}from"./train-front-DEdXNqmw.js";import{t as o}from"./tram-front-CcO3pEV6.js";import{Au as s,Ji as c,Ld as l,Ul as u,b as d,cr as f,qi as p,sr as m,y as h}from"./index-IO3qBKBs.js";var g=e(l(),1),_=s(),v={title:{ja:`旅程タイムライン`,zh:`行程时间轴`,en:`Trip timeline`},group:`time`},y=c({ja:{basic:`日帰りの旅程`,basicNote:`各予定の高さは所要時間に比例します。startとendを渡すと、間の空き時間が自動で計算されます。`,tight:`乗り継ぎ時間が短い場合`,tightNote:`予定の間隔がtightMinutes未満になると線が細くなり、次の予定のwarningが表示されます。`,choose:`その場で列車を変更する`,chooseNote:`childrenに渡した内容は予定の下に展開されます。時刻が変わっても同じidを保てば、新しい位置へ移動します。`,nights:`宿泊を含む2日間の旅程`,nightsNote:`opensを指定すると、宿泊のように日をまたぐ予定をつなげて表示できます。`,day:`1月20日（水）`,nextDay:`1月21日（木）`,out:`金沢行きの列車`,outNote:`あおばね 122号`,lateNote:`あおばね 126号`,ride:`バスで白帆食品へ`,meeting:`白帆食品で打ち合わせ`,home:`東京行きの列車`,homeNote:`あおばね 175号`,flight:`羽田行きの便`,flightNote:`マリンエア 208便、第1ターミナル`,connection:`函館行きの便`,connectionNote:`マリンエア 31便、第2ターミナル`,warning:`ターミナル間の移動だけでも徒歩15分かかります。`,other:`後の便を見る`,trains:`金沢行きの列車`,earlier:`30分早い`,later:`30分遅い`,same:`同額`,price:`¥14,200`,hotel:`ホテル湊テラス`,hotelNote:`朝食付き`,hotelPrice:`¥14,500`,checkout:`チェックアウト`},zh:{basic:`单日行程`,basicNote:`按实际耗时展示每一站，传入 start 和 end 后会自动推算中间的空档。`,tight:`换乘时间紧张`,tightNote:`两站间隔不足 tightMinutes 时连线会收窄，并显示下一站的 warning。`,choose:`就地改选车次`,chooseNote:`节点的 children 会在下方展开。修改时间时保留原 id，节点就会移到新位置。`,nights:`跨夜两天行程`,nightsNote:`设置 opens 后，住宿节点会跨过当天末尾延续到次日。`,day:`1月20日 周三`,nextDay:`1月21日 周四`,out:`前往长沙的列车`,outNote:`岭湘 122`,lateNote:`岭湘 126`,ride:`乘地铁前往澄湾食品`,meeting:`在澄湾食品开会`,home:`返回广州的列车`,homeNote:`岭湘 175`,flight:`飞往北京的航班`,flightNote:`辰航 208，2 号航站楼`,connection:`飞往哈尔滨的航班`,connectionNote:`辰航 31，3 号航站楼`,warning:`光换航站楼步行就要 15 分钟。`,other:`查看后续航班`,trains:`前往长沙的列车`,earlier:`早 30 分钟`,later:`晚 30 分钟`,same:`价格相同`,price:`¥316`,hotel:`汀兰酒店`,hotelNote:`含早餐`,hotelPrice:`¥458`,checkout:`退房`},en:{basic:`Single-day trip`,basicNote:`Stop heights scale with duration, and gaps are calculated automatically from start and end.`,tight:`Tight connections`,tightNote:`Gaps shorter than tightMinutes pinch the timeline and surface the next stop’s warning.`,choose:`Swapping a stop inline`,chooseNote:`Pass inline options as children. Keep the stop’s id stable when its time changes so it moves to its new slot.`,nights:`Overnight stays`,nightsNote:`Set opens on an overnight stop so it spans past midnight into the next day.`,day:`Wednesday, January 20`,nextDay:`Thursday, January 21`,out:`Train to Baltimore`,outNote:`Northline 122`,lateNote:`Northline 126`,ride:`Light rail to Harbor Lane`,meeting:`Meeting at Harbor Lane`,home:`Train to New York`,homeNote:`Northline 175`,flight:`Flight to Boston`,flightNote:`Seaway 208, Terminal B`,connection:`Flight to Halifax`,connectionNote:`Seaway 31, Terminal E`,warning:`Changing terminals takes 15 minutes on foot.`,other:`Show later flights`,trains:`Train to Baltimore`,earlier:`30 min earlier`,later:`30 min later`,same:`Same price`,price:`$112`,hotel:`Pier House`,hotelNote:`Breakfast included`,hotelPrice:`$198`,checkout:`Check out`}},`trip-timeline.texts`),b=new Date(2027,0,20).getTime(),x=new Date(2027,0,21).getTime(),S=36e5;function C(){let e=p(y);return(0,_.jsx)(n,{style:{width:360},days:[{id:`wednesday`,label:e.day,start:b+9*S,stops:[{id:`out`,icon:a,start:b+9.5*S,end:b+12*S,title:e.out,note:e.outNote,price:e.price},{id:`ride`,icon:o,start:b+12*S,end:b+12.25*S,title:e.ride},{id:`meeting`,icon:t,start:b+13*S,end:b+16.5*S,title:e.meeting,main:!0},{id:`home`,icon:a,start:b+18.5*S,end:b+21*S,title:e.home,note:e.homeNote,price:e.price}]}]})}function w(){let e=p(y);return(0,_.jsx)(n,{style:{width:360},tightMinutes:45,days:[{id:`wednesday`,label:e.day,start:b+8*S,stops:[{id:`flight`,icon:i,start:b+8.25*S,end:b+9.75*S,title:e.flight,note:e.flightNote},{id:`connection`,icon:i,start:b+10.25*S,end:b+12*S,title:e.connection,note:e.connectionNote,warning:(0,_.jsxs)(_.Fragment,{children:[e.warning,(0,_.jsx)(u,{tone:`quiet`,size:`compact`,children:e.other})]})}]}]})}function T(){let e=p(y),[r,i]=(0,g.useState)(`late`),s=r===`late`,c=b+(s?10:9.5)*S;return(0,_.jsx)(n,{style:{width:360},days:[{id:`wednesday`,label:e.day,start:b+9*S,stops:[{id:`out`,icon:a,start:c,end:c+2.5*S,title:e.out,note:s?e.lateNote:e.outNote,price:e.price,children:(0,_.jsxs)(m,{"aria-label":e.trains,value:r,onValueChange:i,children:[(0,_.jsx)(f,{value:`early`,differences:[e.earlier,e.same],children:`09:30`}),(0,_.jsx)(f,{value:`late`,differences:[e.later,e.same],children:`10:00`})]})},{id:`ride`,icon:o,start:c+2.5*S,end:c+2.8*S,title:e.ride},{id:`meeting`,icon:t,start:b+13*S,end:b+15*S,title:e.meeting,main:!0}]}]})}function E(){let e=p(y);return(0,_.jsx)(n,{style:{width:640},days:[{id:`wednesday`,label:e.day,start:b+13*S,stops:[{id:`meeting`,icon:t,start:b+13*S,end:b+16.5*S,title:e.meeting,main:!0},{id:`hotel`,icon:r,start:b+17*S,end:b+20*S,title:e.hotel,note:e.hotelNote,price:e.hotelPrice,opens:`end`}]},{id:`thursday`,label:e.nextDay,start:x+8*S,stops:[{id:`night`,icon:r,start:x+8*S,end:x+9.5*S,title:e.checkout,opens:`start`},{id:`home`,icon:a,start:x+10.5*S,end:x+13*S,title:e.home,note:e.homeNote,price:e.price}]}]})}function D(){let e=p(y);return(0,_.jsxs)(d,{children:[(0,_.jsx)(h,{id:`one-day`,code:{ja:`import { Handshake, TrainFront, TramFront } from "lucide-react";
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
          label: "1月20日（水）",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: "金沢行きの列車",
              note: "あおばね 122号",
              price: "¥14,200",
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: "バスで白帆食品へ",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "白帆食品で打ち合わせ",
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: "東京行きの列車",
              note: "あおばね 175号",
              price: "¥14,200",
            },
          ],
        },
      ]}
    />
  );
}`,zh:`import { Handshake, TrainFront, TramFront } from "lucide-react";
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
          label: "1月20日 周三",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: "前往长沙的列车",
              note: "岭湘 122",
              price: "¥316",
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: "乘地铁前往澄湾食品",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "在澄湾食品开会",
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: "返回广州的列车",
              note: "岭湘 175",
              price: "¥316",
            },
          ],
        },
      ]}
    />
  );
}`,en:`import { Handshake, TrainFront, TramFront } from "lucide-react";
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
          label: "Wednesday, January 20",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: "Train to Baltimore",
              note: "Northline 122",
              price: "$112",
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: "Light rail to Harbor Lane",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "Meeting at Harbor Lane",
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: "Train to New York",
              note: "Northline 175",
              price: "$112",
            },
          ],
        },
      ]}
    />
  );
}`,key:`trip-timeline.code.one-day`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:C}),(0,_.jsx)(h,{id:`choose-in-place`,code:{ja:`import { Handshake, TrainFront, TramFront } from "lucide-react";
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
          label: "1月20日（水）",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: "金沢行きの列車",
              note: isLate ? "あおばね 126号" : "あおばね 122号",
              price: "¥14,200",
              children: (
                <RadioGroup
                  aria-label="金沢行きの列車"
                  value={train}
                  onValueChange={setTrain}
                >
                  <RadioTile value="early" differences={["30分早い", "同額"]}>
                    09:30
                  </RadioTile>
                  <RadioTile value="late" differences={["30分遅い", "同額"]}>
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
              title: "バスで白帆食品へ",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: "白帆食品で打ち合わせ",
              main: true,
            },
          ],
        },
      ]}
    />
  );
}`,zh:`import { Handshake, TrainFront, TramFront } from "lucide-react";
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
          label: "1月20日 周三",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: "前往长沙的列车",
              note: isLate ? "岭湘 126" : "岭湘 122",
              price: "¥316",
              children: (
                <RadioGroup
                  aria-label="前往长沙的列车"
                  value={train}
                  onValueChange={setTrain}
                >
                  <RadioTile
                    value="early"
                    differences={["早 30 分钟", "价格相同"]}
                  >
                    09:30
                  </RadioTile>
                  <RadioTile
                    value="late"
                    differences={["晚 30 分钟", "价格相同"]}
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
              title: "乘地铁前往澄湾食品",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: "在澄湾食品开会",
              main: true,
            },
          ],
        },
      ]}
    />
  );
}`,en:`import { Handshake, TrainFront, TramFront } from "lucide-react";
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
          label: "Wednesday, January 20",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: "Train to Baltimore",
              note: isLate ? "Northline 126" : "Northline 122",
              price: "$112",
              children: (
                <RadioGroup
                  aria-label="Train to Baltimore"
                  value={train}
                  onValueChange={setTrain}
                >
                  <RadioTile
                    value="early"
                    differences={["30 min earlier", "Same price"]}
                  >
                    09:30
                  </RadioTile>
                  <RadioTile
                    value="late"
                    differences={["30 min later", "Same price"]}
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
              title: "Light rail to Harbor Lane",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: "Meeting at Harbor Lane",
              main: true,
            },
          ],
        },
      ]}
    />
  );
}`,key:`trip-timeline.code.choose-in-place`},needs:{parts:[`radio-group`],packages:[]},title:e.choose,note:e.chooseNote,of:T}),(0,_.jsx)(h,{id:`tight-change`,code:{ja:`import { Plane } from "lucide-react";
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
          label: "1月20日（水）",
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: "羽田行きの便",
              note: "マリンエア 208便、第1ターミナル",
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: "函館行きの便",
              note: "マリンエア 31便、第2ターミナル",
              warning: (
                <>
                  ターミナル間の移動だけでも徒歩15分かかります。
                  <Button tone="quiet" size="compact">
                    後の便を見る
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}`,zh:`import { Plane } from "lucide-react";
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
          label: "1月20日 周三",
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: "飞往北京的航班",
              note: "辰航 208，2 号航站楼",
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: "飞往哈尔滨的航班",
              note: "辰航 31，3 号航站楼",
              warning: (
                <>
                  光换航站楼步行就要 15 分钟。
                  <Button tone="quiet" size="compact">
                    查看后续航班
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}`,en:`import { Plane } from "lucide-react";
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
          label: "Wednesday, January 20",
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: "Flight to Boston",
              note: "Seaway 208, Terminal B",
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: "Flight to Halifax",
              note: "Seaway 31, Terminal E",
              warning: (
                <>
                  Changing terminals takes 15 minutes on foot.
                  <Button tone="quiet" size="compact">
                    Show later flights
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}`,key:`trip-timeline.code.tight-change`},needs:{parts:[`button`],packages:[]},title:e.tight,note:e.tightNote,of:w}),(0,_.jsx)(h,{id:`over-night`,code:{ja:`import { Handshake, Hotel, TrainFront } from "lucide-react";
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
          label: "1月20日（水）",
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "白帆食品で打ち合わせ",
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: "ホテル湊テラス",
              note: "朝食付き",
              price: "¥14,500",
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: "1月21日（木）",
          start: thursday + 8 * hour,
          stops: [
            {
              id: "night",
              icon: Hotel,
              start: thursday + 8 * hour,
              end: thursday + 9.5 * hour,
              title: "チェックアウト",
              opens: "start",
            },
            {
              id: "home",
              icon: TrainFront,
              start: thursday + 10.5 * hour,
              end: thursday + 13 * hour,
              title: "東京行きの列車",
              note: "あおばね 175号",
              price: "¥14,200",
            },
          ],
        },
      ]}
    />
  );
}`,zh:`import { Handshake, Hotel, TrainFront } from "lucide-react";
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
          label: "1月20日 周三",
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "在澄湾食品开会",
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: "汀兰酒店",
              note: "含早餐",
              price: "¥458",
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: "1月21日 周四",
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
              title: "返回广州的列车",
              note: "岭湘 175",
              price: "¥316",
            },
          ],
        },
      ]}
    />
  );
}`,en:`import { Handshake, Hotel, TrainFront } from "lucide-react";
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
          label: "Wednesday, January 20",
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "Meeting at Harbor Lane",
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: "Pier House",
              note: "Breakfast included",
              price: "$198",
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: "Thursday, January 21",
          start: thursday + 8 * hour,
          stops: [
            {
              id: "night",
              icon: Hotel,
              start: thursday + 8 * hour,
              end: thursday + 9.5 * hour,
              title: "Check out",
              opens: "start",
            },
            {
              id: "home",
              icon: TrainFront,
              start: thursday + 10.5 * hour,
              end: thursday + 13 * hour,
              title: "Train to New York",
              note: "Northline 175",
              price: "$112",
            },
          ],
        },
      ]}
    />
  );
}`,key:`trip-timeline.code.over-night`},needs:{parts:[],packages:[]},title:e.nights,note:e.nightsNote,of:E})]})}export{D as default,v as meta,y as texts};