import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    dark: "深色模式",
    search: "搜尋更快",
    drafts: "共用草稿",
    isNew: "最新",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/changelog")>;
