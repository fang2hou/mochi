import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    ticket: "승차권 예약",
    ticketNote:
      "from과 to로 이동 구간을 그리고, 절취선 아래에 복사할 수 있는 number와 facts를 보여 줍니다.",
    hotel: "숙소 예약",
    held: "확정 전 임시 확보",
    heldNote: "결제 전 잠시 잡아 둔 예약에는 held를 씁니다.",
    cancelled: "취소된 예약",
    train: "부산행 열차",
    date: "1월 20일 수요일",
    from: "서울",
    to: "부산",
    trainName: "열차",
    trainValue: "가온 122",
    seat: "좌석",
    seatValue: "4호차 12A",
    price: "₩59,000",
    number: "GO-48C7Q2",
    house: "해빛 호텔",
    nights: "1월 20일 수요일, 1박",
    guests: "인원",
    guestsValue: "1명",
    breakfast: "조식",
    breakfastValue: "포함",
    housePrice: "₩165,000",
    houseNumber: "HB-20714",
  },
} satisfies FurtherTexts<typeof import("../../demos/booking-card")>;
