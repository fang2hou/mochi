import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    mentions: "提及",
    night: "夜間勿擾",
    weekly: "每週郵件摘要",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/settings")>;
