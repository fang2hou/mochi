import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { train: "往高雄列車", meeting: "客戶會議" },
} satisfies FurtherTexts<typeof import("../../../scenes/trip-timeline")>;
