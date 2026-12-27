import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { title: "목표", draft: "초안", open: "공유됨", publish: "공유" },
} satisfies FurtherTexts<typeof import("../../../scenes/page-header")>;
