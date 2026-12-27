import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    caret: "입력 커서",
    caretNote:
      "글자를 입력할수록 함께 늘어나는 필드 안에 2px 두께의 커서를 그립니다.",
    start: "3월 10일에 정식 출시하고\n2월 중 고객 설명회를 두 차례 진행합니다.",
    memo: "메모",
  },
} satisfies FurtherTexts<typeof import("../../demos/caret")>;
