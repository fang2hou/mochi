import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { title: "年度目標", draft: "草稿", open: "已共用", publish: "共用" },
} satisfies FurtherTexts<typeof import("../../../scenes/page-header")>;
