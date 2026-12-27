import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "견적서.pdf",
    more: "더보기",
    rename: "이름 변경",
    share: "공유",
    copy: "복제",
    remove: "삭제",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/menu")>;
