import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "좌석배치도.pdf",
    open: "열기",
    copy: "복사",
    print: "인쇄",
    remove: "삭제",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/context-menu")>;
