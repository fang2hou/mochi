import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "간식은 뭘로 할까요?",
    one: "도넛",
    other: "과일",
    own: "직접 입력…",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/questionnaire")>;
