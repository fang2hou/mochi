import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    home: "홈",
    levels: ["영업팀", "고객사", "2026년"],
    page: "가을 박람회",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/breadcrumb")>;
