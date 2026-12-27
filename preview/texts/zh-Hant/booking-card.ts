import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    ticket: "車票預訂",
    ticketNote:
      "from 與 to 會繪出起訖路線；分隔線下方顯示 facts 與可點擊複製的 number。",
    hotel: "飯店訂房",
    held: "暫時保留",
    heldNote: "state 設為 held 代表僅先保留名額、尚未完成開票或訂房。",
    cancelled: "已取消預訂",
    train: "往高雄列車",
    date: "1月20日 週三",
    from: "台北",
    to: "高雄",
    trainName: "車次",
    trainValue: "南辰 122 次",
    seat: "座位",
    seatValue: "4 車 12A",
    price: "NT$1,380",
    number: "NC-48C7Q2",
    house: "灣畔行旅",
    nights: "1月20日 週三，1 晚",
    guests: "入住人數",
    guestsValue: "1 位大人",
    breakfast: "早餐",
    breakfastValue: "含早餐",
    housePrice: "NT$3,800",
    houseNumber: "GW-20714",
  },
} satisfies FurtherTexts<typeof import("../../demos/booking-card")>;
