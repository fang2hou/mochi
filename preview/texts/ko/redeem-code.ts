import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본 사용법",
    basicNote:
      "mhck 7k2p 9xw4를 입력해 보세요. 공백, 하이픈, 소문자, 전각 문자가 섞여 있어도 그대로 인식합니다.",
    results: "처리 결과",
    ownMessage: "맞춤 안내 문구",
    ownMessageNote:
      "message를 넘기면 기본 문구를 대체합니다. 최소 주문 금액까지 얼마가 부족한지 알려 줄 때 유용합니다.",
    advice: "해결 방법까지 안내하기",
    adviceDo:
      "코드가 적용되지 않는 이유를 알리고 입력한 코드는 그대로 남겨 둡니다.",
    adviceDont:
      "유효하지 않다는 말만 띄우고 입력창을 비우면 처음부터 다시 입력해야 합니다.",
    gain: "₩3,000 할인",
    tooSmall: "₩40,000 이상 주문 시 사용할 수 있습니다. ₩2,000 더 담아 주세요.",
    vague: "유효하지 않은 코드입니다.",
    code: "WINTER3000",
  },
} satisfies FurtherTexts<typeof import("../../demos/redeem-code")>;
