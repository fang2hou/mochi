import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    copied: "已複製連結",
    saved: "筆記已儲存",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toast")>;
