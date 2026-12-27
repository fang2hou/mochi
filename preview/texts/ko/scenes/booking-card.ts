import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    train: "오전 열차",
    from: "서울",
    to: "부산",
    seat: "좌석",
    seatValue: "12A, 창측",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/booking-card")>;
