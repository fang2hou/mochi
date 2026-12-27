import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    question: "저녁 식사 몇 명?",
    list: "명단",
    call: "통화",
    twelve: "12명",
    fifteen: "15명",
    use: "선택",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/source-conflict")>;
