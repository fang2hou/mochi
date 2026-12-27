import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { copied: "링크 복사됨", saved: "회의록 저장됨" },
} satisfies FurtherTexts<typeof import("../../../scenes/toast")>;
