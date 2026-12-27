import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "들러 주셔서\n감사합니다.",
    more: "더 보기",
    rest: "탕비실 약과는\n다 나갔어요.",
    last: "다음에 또 봬요.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/collapsible")>;
