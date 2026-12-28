import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "본문 옆 목차",
    line: "좁은 화면의 한 줄 표시",
    lineNote:
      "화면 너비가 breakpoint 미만이면 현재 제목을 한 줄로 보여주며, 누르면 목록이 펼쳐집니다.",
    progress: "읽기 진행률",
    read: "읽은 비율",
    before: "출장 전 준비",
    beforeText:
      "출발 최소 1주일 전까지 부서장 승인을 받아야 합니다. 출장지와 일정, 예상 비용을 입력해 주세요.",
    booking: "예약",
    bookingText:
      "회사로 직접 청구되도록 사내 출장 포털에서 예약합니다. 외부에서 예약한 경우 예약 확인서를 보관해 주세요.",
    trains: "열차",
    trainsText:
      "일반실 좌석으로 예매합니다. 이동 시간이 4시간을 넘으면 특실을 이용할 수 있습니다.",
    hotels: "숙박",
    hotelsText:
      "숙박비 한도는 1박당 세금 포함 180,000원입니다. 한도 내 숙소가 없으면 미리 문의해 주세요.",
    receipts: "영수증",
    receiptsText:
      "영수증은 받은 당일에 촬영해 등록합니다. 종이 영수증은 따로 제출하지 않습니다.",
    allowance: "일비",
    allowanceText: "다음 달 급여와 함께 지급됩니다.",
    questions: "문의",
    questionsText: "사내 출장 지원팀으로 문의해 주세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/page-contents")>;
