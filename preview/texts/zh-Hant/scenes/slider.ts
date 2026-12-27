import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { length: "會議長度", minutes: "分鐘" },
} satisfies FurtherTexts<typeof import("../../../scenes/slider")>;
