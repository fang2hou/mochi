import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { before: "早", last: "安" },
} satisfies FurtherTexts<typeof import("../../../scenes/caret")>;
