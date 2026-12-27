import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { call: "날씨 조회", found: "부산", value: "맑음, 18°" },
} satisfies FurtherTexts<typeof import("../../../scenes/tool-call")>;
