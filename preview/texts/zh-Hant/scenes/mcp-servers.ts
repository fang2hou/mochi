import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    search: "搜尋頁面",
    remove: "刪除頁面",
    always: "允許",
    ask: "詢問",
    never: "禁止",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/mcp-servers")>;
