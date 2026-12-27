import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    figures: "숫자",
    figuresNote:
      "그대로인 숫자는 자리를 지키고 바뀐 자릿수만 위아래로 회전합니다.",
    more: "늘리기",
    less: "줄이기",
    going: (count) => `${count}명 참석`,
    price: "합계",
    priceOf: (count) => `₩${(count * 25000).toLocaleString("ko-KR")}`,
    words: "텍스트",
    wordsNote:
      "문구 길이가 달라지면 양옆 텍스트와 버튼도 그에 맞춰 부드럽게 밀려납니다.",
    next: "다음",
    states: [
      "회신 기한 3월 12일",
      "회신 기한 4월 5일",
      "회신 완료",
      "회신 불필요",
    ],
    line: "명령어",
    lineNote: "",
    tool: "도구",
  },
} satisfies FurtherTexts<typeof import("../../demos/text-morph")>;
