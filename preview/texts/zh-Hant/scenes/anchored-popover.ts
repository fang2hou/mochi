import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    text: ["請於", "週五", "中午前送件。"],
    more: ["先到櫃檯簽收，", "再送上樓。"],
    note: "不是下週一嗎？",
    send: "傳送",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/anchored-popover")>;
