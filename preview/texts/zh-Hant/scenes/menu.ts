import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "報價單.pdf",
    more: "更多",
    rename: "重新命名",
    share: "分享",
    copy: "建立副本",
    remove: "刪除",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/menu")>;
