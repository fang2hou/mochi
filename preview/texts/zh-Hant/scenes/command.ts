import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    query: "會議",
    items: ["會議記錄", "會議室預約", "新增會議"],
    group: "搜尋結果",
    shortcutKeys: ["M", "G", "T"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/command")>;
