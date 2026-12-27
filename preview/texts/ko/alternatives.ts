import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    differences: "현재 선택과 비교",
    differencesNote:
      "선택된 항목을 기준으로 차이를 계산해 넘기면 다른 카드를 누를 때마다 기준이 함께 바뀝니다.",
    reasons: "추천 이유가 있는 제안",
    reasonsNote:
      "reason 앞에는 에이전트 아이콘이 붙습니다. 추천 표시는 최대 한 곳에만 두세요.",
    gone: "마감된 선택지",
    goneNote: "gone을 넘기면 해당 항목이 제외되고 사유가 함께 표시됩니다.",
    locked: "선택 완료",
    train: "부산행 열차",
    arrives: "11:59 도착",
    arrivesLater: "12:29 도착",
    earlier: "30분 일찍",
    later: "30분 늦게",
    cheaper: "−₩5,000",
    dearer: "+₩5,000",
    time: "추천 시간",
    tuesday: "1월 26일 화요일",
    wednesday: "1월 27일 수요일",
    best: "모두 비어 있고 오전 9시 이전 일정 없음",
    straight: "모두 비어 있음, 지훈 님은 앞 회의 직후 참석",
    hotel: "숙소",
    pier: "해빛 호텔",
    pierNote: "고객사에서 12분",
    chandler: "호텔 서정",
    chandlerNote: "고객사에서 16분",
    mill: "스테이 나루",
    millNote: "고객사에서 25분",
    soldOut: "매진",
    millCheaper: "−₩35,000",
  },
} satisfies FurtherTexts<typeof import("../../demos/alternatives")>;
