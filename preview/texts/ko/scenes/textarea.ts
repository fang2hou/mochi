import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    note: "다들 수고 많으셨어요!\n탕비실에 케이크 뒀어요.",
    more: "\n맛있게 드세요!",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/textarea")>;
