import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "辦公室搬遷",
    steps: ["選定搬家公司", "打包裝箱", "通知客戶"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/plan")>;
