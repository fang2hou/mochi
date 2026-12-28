import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    dark: "다크 모드",
    search: "빠른 검색",
    drafts: "초안 공유",
    isNew: "신규",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/changelog")>;
