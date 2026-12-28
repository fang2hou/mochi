import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bowl: "青釉碗",
    cup: "粗陶杯",
    pack: "待包裝",
    way: "配送中",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/orders")>;
