import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    train: "早班列車",
    from: "台北",
    to: "高雄",
    seat: "座位",
    seatValue: "12A 靠窗",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/booking-card")>;
