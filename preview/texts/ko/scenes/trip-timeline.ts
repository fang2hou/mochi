import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { train: "부산행 열차", meeting: "미팅" },
} satisfies FurtherTexts<typeof import("../../../scenes/trip-timeline")>;
