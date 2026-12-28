import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    cake1: "蛋糕到了",
    cake2: "已經切好了",
    cake3: "吃光了",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/timeline")>;
