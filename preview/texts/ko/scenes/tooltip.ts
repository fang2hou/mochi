import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { reply: "답변", archive: "보관", star: "별표", remove: "삭제" },
} satisfies FurtherTexts<typeof import("../../../scenes/tooltip")>;
