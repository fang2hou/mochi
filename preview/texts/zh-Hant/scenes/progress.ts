import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "Q3 季報.pdf",
    left: ["還剩 40 秒", "還剩 25 秒", "還剩 10 秒"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/progress")>;
