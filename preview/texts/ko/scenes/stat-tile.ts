import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { label: "신규 고객사", unit: "곳", note: "전월 대비 +12" },
} satisfies FurtherTexts<typeof import("../../../scenes/stat-tile")>;
