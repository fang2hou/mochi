import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    done: "全部處理完了，休息一下。",
    short: "全部處理完了。",
    write: "撰寫新郵件",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/empty-state")>;
