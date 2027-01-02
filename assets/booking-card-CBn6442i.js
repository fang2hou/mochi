import{t as e}from"./hotel-BHCygd-Y.js";import{t}from"./train-front-B67c4ctT.js";import{t as n}from"./booking-card-wIbSy6D1.js";import{Au as r,Ji as i,b as a,qi as o,y as s}from"./index-6fS1s7VO.js";var c=r(),l={title:{ja:`予約カード`,zh:`预订卡片`,en:`Booking card`},group:`time`},u=i({ja:{ticket:`列車のきっぷ`,ticketNote:`fromとtoで発着を示し、区切り線の下にnumberとfactsを並べます。予約番号はコピーできます。`,hotel:`ホテルの予約`,held:`仮押さえ中`,heldNote:`予約確定前の仮押さえにはheldを使います。`,cancelled:`キャンセル済みの予約`,train:`金沢行きの列車`,date:`1月20日（水）`,from:`東京`,to:`金沢`,trainName:`列車`,trainValue:`あおばね 122号`,seat:`座席`,seatValue:`4号車 12A席`,price:`¥14,200`,number:`AO-48C7Q2`,house:`ホテル湊テラス`,nights:`1月20日（水）から1泊`,guests:`人数`,guestsValue:`1名`,breakfast:`朝食`,breakfastValue:`あり`,housePrice:`¥14,500`,houseNumber:`MT-20714`},zh:{ticket:`列车车票`,ticketNote:`from 和 to 组成行程起止，分割线下方展示 number 与 facts，订单号可点击复制。`,hotel:`酒店订单`,held:`仅作预留`,heldNote:`held 用于名额已锁定但尚未正式出单的状态。`,cancelled:`已取消订单`,train:`前往长沙的列车`,date:`1月20日 周三`,from:`广州`,to:`长沙`,trainName:`车次`,trainValue:`岭湘 122`,seat:`座位`,seatValue:`4 车 12A`,price:`¥316`,number:`LX-48C7Q2`,house:`汀兰酒店`,nights:`1月20日 周三，1 晚`,guests:`入住人`,guestsValue:`1 人`,breakfast:`早餐`,breakfastValue:`含早餐`,housePrice:`¥458`,houseNumber:`TL-20714`},en:{ticket:`Train ticket`,ticketNote:`from and to render the route. number and facts sit below the divider, and the confirmation number can be copied.`,hotel:`Hotel booking`,held:`On hold`,heldNote:`Use held when a spot is reserved temporarily and not yet booked.`,cancelled:`Canceled booking`,train:`Train to Baltimore`,date:`Wednesday, January 20`,from:`New York`,to:`Baltimore`,trainName:`Train`,trainValue:`Northline 122`,seat:`Seat`,seatValue:`Car 4, 12A`,price:`$112`,number:`NL-48C7Q2`,house:`Pier House`,nights:`Wednesday, January 20, 1 night`,guests:`Guests`,guestsValue:`1 guest`,breakfast:`Breakfast`,breakfastValue:`Included`,housePrice:`$198`,houseNumber:`PH-20714`}},`booking-card.texts`);function d(){let e=o(u);return(0,c.jsx)(n,{style:{width:460},icon:t,title:e.train,note:e.date,from:{time:`09:33`,place:e.from},to:{time:`11:59`,place:e.to},number:e.number,facts:[[e.trainName,e.trainValue],[e.seat,e.seatValue]],price:e.price})}function f(){let t=o(u);return(0,c.jsx)(n,{style:{width:460},icon:e,title:t.house,note:t.nights,number:t.houseNumber,facts:[[t.breakfast,t.breakfastValue]],price:t.housePrice})}function p(){let t=o(u);return(0,c.jsx)(n,{style:{width:460},icon:e,title:t.house,note:t.nights,state:`held`,facts:[[t.guests,t.guestsValue]],price:t.housePrice})}function m(){let t=o(u);return(0,c.jsx)(n,{style:{width:460},icon:e,title:t.house,note:t.nights,state:`cancelled`,number:t.houseNumber,price:t.housePrice})}function h(){let e=o(u);return(0,c.jsxs)(a,{children:[(0,c.jsx)(s,{id:`ticket`,code:{ja:`import { TrainFront } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Ticket() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={TrainFront}
      title="金沢行きの列車"
      note="1月20日（水）"
      from={{ time: "09:33", place: "東京" }}
      to={{ time: "11:59", place: "金沢" }}
      number="AO-48C7Q2"
      facts={[
        ["列車", "あおばね 122号"],
        ["座席", "4号車 12A席"],
      ]}
      price="¥14,200"
    />
  );
}`,zh:`import { TrainFront } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Ticket() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={TrainFront}
      title="前往长沙的列车"
      note="1月20日 周三"
      from={{ time: "09:33", place: "广州" }}
      to={{ time: "11:59", place: "长沙" }}
      number="LX-48C7Q2"
      facts={[
        ["车次", "岭湘 122"],
        ["座位", "4 车 12A"],
      ]}
      price="¥316"
    />
  );
}`,en:`import { TrainFront } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Ticket() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={TrainFront}
      title="Train to Baltimore"
      note="Wednesday, January 20"
      from={{ time: "09:33", place: "New York" }}
      to={{ time: "11:59", place: "Baltimore" }}
      number="NL-48C7Q2"
      facts={[
        ["Train", "Northline 122"],
        ["Seat", "Car 4, 12A"],
      ]}
      price="$112"
    />
  );
}`,key:`booking-card.code.ticket`},needs:{parts:[],packages:[]},title:e.ticket,note:e.ticketNote,of:d}),(0,c.jsx)(s,{id:`stay`,code:{ja:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Stay() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="ホテル湊テラス"
      note="1月20日（水）から1泊"
      number="MT-20714"
      facts={[["朝食", "あり"]]}
      price="¥14,500"
    />
  );
}`,zh:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Stay() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="汀兰酒店"
      note="1月20日 周三，1 晚"
      number="TL-20714"
      facts={[["早餐", "含早餐"]]}
      price="¥458"
    />
  );
}`,en:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Stay() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="Pier House"
      note="Wednesday, January 20, 1 night"
      number="PH-20714"
      facts={[["Breakfast", "Included"]]}
      price="$198"
    />
  );
}`,key:`booking-card.code.stay`},needs:{parts:[],packages:[]},title:e.hotel,of:f}),(0,c.jsx)(s,{id:`held`,code:{ja:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Held() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="ホテル湊テラス"
      note="1月20日（水）から1泊"
      state="held"
      facts={[["人数", "1名"]]}
      price="¥14,500"
    />
  );
}`,zh:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Held() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="汀兰酒店"
      note="1月20日 周三，1 晚"
      state="held"
      facts={[["入住人", "1 人"]]}
      price="¥458"
    />
  );
}`,en:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Held() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="Pier House"
      note="Wednesday, January 20, 1 night"
      state="held"
      facts={[["Guests", "1 guest"]]}
      price="$198"
    />
  );
}`,key:`booking-card.code.held`},needs:{parts:[],packages:[]},title:e.held,note:e.heldNote,of:p}),(0,c.jsx)(s,{id:`cancelled`,code:{ja:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Cancelled() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="ホテル湊テラス"
      note="1月20日（水）から1泊"
      state="cancelled"
      number="MT-20714"
      price="¥14,500"
    />
  );
}`,zh:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Cancelled() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="汀兰酒店"
      note="1月20日 周三，1 晚"
      state="cancelled"
      number="TL-20714"
      price="¥458"
    />
  );
}`,en:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Cancelled() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="Pier House"
      note="Wednesday, January 20, 1 night"
      state="cancelled"
      number="PH-20714"
      price="$198"
    />
  );
}`,key:`booking-card.code.cancelled`},needs:{parts:[],packages:[]},title:e.cancelled,of:m})]})}export{h as default,l as meta,u as texts};