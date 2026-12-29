import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "이름",
    nameValue: "김지훈",
    bring: "가져갈 것",
    bringValue: "호두파이",
    send: "참석할게요",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/form")>;
