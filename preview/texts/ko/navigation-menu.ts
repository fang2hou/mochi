import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "하나의 패널이 가리킨 항목으로 이동하며, columns로 지정한 열 수에 맞춰 내용 크기로 조절됩니다.",
    current: "현재 페이지",
    currentNote:
      "active는 현재 머무는 페이지를 표시하며 스크린 리더에도 전달됩니다.",
    narrow: "좁은 영역",
    narrowNote:
      "항목이 한 줄에 들어가지 않으면 같은 메뉴가 자동으로 드로어 안에 정리됩니다.",
    brand: "온터",
    product: "제품",
    calendar: "캘린더",
    calendarText: "빈 시간을 확인하고 회의실을 예약",
    documents: "문서",
    documentsText: "변경 이력을 남기며 함께 작성",
    chat: "채팅",
    chatText: "짧은 질문과 빠른 답변",
    invoices: "청구서",
    invoicesText: "청구서를 보내고 입금 내역을 확인",
    resources: "리소스",
    guides: "가이드",
    courses: "강좌",
    news: "새 소식",
    help: "고객센터",
    prices: "요금",
    overview: "개요",
    signIn: "로그인",
  },
} satisfies FurtherTexts<typeof import("../../demos/navigation-menu")>;
