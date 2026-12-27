import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    levels: [
      ["輕快", "快速回覆"],
      ["均衡", "日常工作"],
      ["深入", "處理難題"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/model-picker")>;
