import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    took: "思考了",
    thought: "總共 12 個人。\n如果可以併桌，\n訂兩桌 6 人座剛好。",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/reasoning")>;
