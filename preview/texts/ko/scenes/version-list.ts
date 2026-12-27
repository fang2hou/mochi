import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { shorter: "더 짧게", nicer: "부드러운 말투로", first: "초안" },
} satisfies FurtherTexts<typeof import("../../../scenes/version-list")>;
