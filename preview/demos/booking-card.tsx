import { Hotel, TrainFront } from "lucide-react";
import { BookingCard } from "../../registry/ui/booking-card";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "予約カード", zh: "预订卡片", en: "Booking card" },
  group: "agents",
  order: 34,
};

export const texts = defineTexts({
  ja: {
    ticket: "列車のきっぷ",
    ticketNote:
      "fromとtoで発着を示し、区切り線の下にnumberとfactsを並べます。予約番号はコピーできます。",
    hotel: "ホテルの予約",
    held: "仮押さえ中",
    heldNote: "予約確定前の仮押さえにはheldを使います。",
    cancelled: "キャンセル済みの予約",
    train: "金沢行きの列車",
    date: "1月20日（水）",
    from: "東京",
    to: "金沢",
    trainName: "列車",
    trainValue: "あおばね 122号",
    seat: "座席",
    seatValue: "4号車 12A席",
    price: "¥14,200",
    number: "NL-48C7Q2",
    house: "ホテル湊テラス",
    nights: "1月20日（水）から1泊",
    guests: "人数",
    guestsValue: "1名",
    breakfast: "朝食",
    breakfastValue: "あり",
    housePrice: "¥14,500",
    houseNumber: "PH-20714",
  },
  zh: {
    ticket: "列车车票",
    ticketNote:
      "from 和 to 组成行程起止，分割线下方展示 number 与 facts，订单号可点击复制。",
    hotel: "酒店订单",
    held: "仅作预留",
    heldNote: "held 用于名额已锁定但尚未正式出单的状态。",
    cancelled: "已取消订单",
    train: "前往长沙的列车",
    date: "1月20日 周三",
    from: "广州",
    to: "长沙",
    trainName: "车次",
    trainValue: "岭湘 122",
    seat: "座位",
    seatValue: "4 车 12A",
    price: "¥316",
    number: "LX-48C7Q2",
    house: "汀兰酒店",
    nights: "1月20日 周三，1 晚",
    guests: "入住人",
    guestsValue: "1 人",
    breakfast: "早餐",
    breakfastValue: "含早餐",
    housePrice: "¥458",
    houseNumber: "TL-20714",
  },
  en: {
    ticket: "Train ticket",
    ticketNote:
      "from and to render the route. number and facts sit below the divider, and the confirmation number can be copied.",
    hotel: "Hotel booking",
    held: "On hold",
    heldNote:
      "Use held when a spot is reserved temporarily and not yet booked.",
    cancelled: "Canceled booking",
    train: "Train to Baltimore",
    date: "Wednesday, January 20",
    from: "New York",
    to: "Baltimore",
    trainName: "Train",
    trainValue: "Northline 122",
    seat: "Seat",
    seatValue: "Car 4, 12A",
    price: "$112",
    number: "NL-48C7Q2",
    house: "Pier House",
    nights: "Wednesday, January 20, 1 night",
    guests: "Guests",
    guestsValue: "1 guest",
    breakfast: "Breakfast",
    breakfastValue: "Included",
    housePrice: "$198",
    houseNumber: "PH-20714",
  },
});

function Ticket() {
  const t = useTexts(texts);
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={TrainFront}
      title={t.train}
      note={t.date}
      from={{ time: "09:33", place: t.from }}
      to={{ time: "11:59", place: t.to }}
      number={t.number}
      facts={[
        [t.trainName, t.trainValue],
        [t.seat, t.seatValue],
      ]}
      price={t.price}
    />
  );
}

function Stay() {
  const t = useTexts(texts);
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title={t.house}
      note={t.nights}
      number={t.houseNumber}
      facts={[[t.breakfast, t.breakfastValue]]}
      price={t.housePrice}
    />
  );
}

function Held() {
  const t = useTexts(texts);
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title={t.house}
      note={t.nights}
      state="held"
      facts={[[t.guests, t.guestsValue]]}
      price={t.housePrice}
    />
  );
}

function Cancelled() {
  const t = useTexts(texts);
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title={t.house}
      note={t.nights}
      state="cancelled"
      number={t.houseNumber}
      price={t.housePrice}
    />
  );
}

export default function BookingCardDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.ticket} note={t.ticketNote} of={Ticket} />
      <Example title={t.hotel} of={Stay} />
      <Example title={t.held} note={t.heldNote} of={Held} />
      <Example title={t.cancelled} of={Cancelled} />
    </Examples>
  );
}
