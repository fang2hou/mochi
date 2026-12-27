import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { label: "기간", day: "일", week: "주", month: "월" },
} satisfies FurtherTexts<typeof import("../../../scenes/segmented-control")>;
