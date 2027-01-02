import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "질문이 하나뿐이면 선택하는 즉시 검토 단계를 건너뛰고 바로 제출됩니다.",
    multiple: "복수 선택",
    text: "주관식 질문",
    several: "다단계 질문",
    severalNote:
      "질문이 여러 개면 하나씩 차례대로 묻고 전송 전에 검토 화면을 보여 줍니다.",
    filled: "미리 채워진 답변",
    filledNote:
      "이미 아는 내용은 defaultAnswers로 미리 채워 두어 검토 후 바로 제출하게 합니다.",
    earlier: "이전 답변",
    earlierNote:
      "저장된 답변을 answers로 전달하면 대화를 다시 열었을 때 답변 내용이 표시됩니다.",
    only: "선택지만 표시",
    onlyNote: "주어진 보기 중에서만 골라야 할 때는 직접 입력 행을 숨깁니다.",
    closed: "채팅창에서 바로 답변",
    closedNote:
      "사용자가 아래 메시지 입력창에 직접 답변을 보내면 질문 카드는 자동으로 닫힙니다.",
    again: "다시 재생",
    format: "어떤 형식의 보고서가 필요한가요?",
    page: "한 페이지 요약본",
    slides: "회의용 발표 자료",
    full: "근거 자료를 포함한 상세 보고서",
    transport: "부산에는 어떻게 이동하실 건가요?",
    transportNote: "회의는 목요일 오후 1시에 시작해요.",
    morning: "당일 오전 KTX",
    morningNote: "오전 8시에 출발해 10시 40분에 도착해요.",
    evening: "전날 저녁 KTX",
    eveningNote: "호텔 1박이 추가돼요.",
    plane: "당일 오전 항공편",
    hotel: "숙소에 꼭 필요한 조건을 골라 주세요.",
    hotelMore: "피트니스 센터 등 기타 요청 사항",
    near: "회의 장소까지 도보 이동 가능",
    breakfast: "조식 포함",
    quiet: "업무 보기 좋은 조용한 객실",
    wishes: "더 알려 주실 내용이 있나요?",
    wishesExample: "예: 금요일 오후 3시 전에는 서울 도착",
    terms: "이 호텔로 예약할까요?",
    termsNote: "예약 후에는 환불이 불가능한 요금제예요.",
    yes: "약관 동의 및 예약",
    no: "예약하지 않음",
    gym: "아침 일찍 여는 피트니스 센터",
    message: "화상 참석으로 바뀌어서 출장 예약은 안 하셔도 돼요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/questionnaire")>;
