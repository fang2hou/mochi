var e={texts:{ticket:`車票預訂`,ticketNote:`from 與 to 會繪出起訖路線；分隔線下方顯示 facts 與可點擊複製的 number。`,hotel:`飯店訂房`,held:`暫時保留`,heldNote:`state 設為 held 代表僅先保留名額、尚未完成開票或訂房。`,cancelled:`已取消預訂`,train:`往高雄列車`,date:`1月20日 週三`,from:`台北`,to:`高雄`,trainName:`車次`,trainValue:`南辰 122 次`,seat:`座位`,seatValue:`4 車 12A`,price:`NT$1,380`,number:`NC-48C7Q2`,house:`灣畔行旅`,nights:`1月20日 週三，1 晚`,guests:`入住人數`,guestsValue:`1 位大人`,breakfast:`早餐`,breakfastValue:`含早餐`,housePrice:`NT$3,800`,houseNumber:`WP-20714`},code:{ticket:`import { TrainFront } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Ticket() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={TrainFront}
      title="往高雄列車"
      note="1月20日 週三"
      from={{ time: "09:33", place: "台北" }}
      to={{ time: "11:59", place: "高雄" }}
      number="NC-48C7Q2"
      facts={[
        ["車次", "南辰 122 次"],
        ["座位", "4 車 12A"],
      ]}
      price="NT$1,380"
    />
  );
}`,stay:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Stay() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="灣畔行旅"
      note="1月20日 週三，1 晚"
      number="WP-20714"
      facts={[["早餐", "含早餐"]]}
      price="NT$3,800"
    />
  );
}`,held:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Held() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="灣畔行旅"
      note="1月20日 週三，1 晚"
      state="held"
      facts={[["入住人數", "1 位大人"]]}
      price="NT$3,800"
    />
  );
}`,cancelled:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Cancelled() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="灣畔行旅"
      note="1月20日 週三，1 晚"
      state="cancelled"
      number="WP-20714"
      price="NT$3,800"
    />
  );
}`}};export{e as default};