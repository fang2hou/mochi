import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["아침 인사", "새 동료 소개", "케이크"],
} satisfies FurtherTexts<typeof import("../../../scenes/sortable-list")>;
