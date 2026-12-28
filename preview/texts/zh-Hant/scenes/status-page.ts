import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    back: "服務已全面恢復正常",
    strip: "過去30天",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/status-page")>;
