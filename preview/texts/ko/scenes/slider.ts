import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { length: "회의 시간", minutes: "분" },
} satisfies FurtherTexts<typeof import("../../../scenes/slider")>;
