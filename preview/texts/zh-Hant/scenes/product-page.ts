import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    color: "顏色",
    sage: "灰綠",
    navy: "藏青",
    rust: "鏽紅",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/product-page")>;
