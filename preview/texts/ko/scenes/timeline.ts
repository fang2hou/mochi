import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    cake1: "케이크 도착",
    cake2: "케이크 자름",
    cake3: "다 먹었어요",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/timeline")>;
