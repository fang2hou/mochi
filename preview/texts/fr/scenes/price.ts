import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { currency: "EUR", now: 68, before: 85 },
} satisfies FurtherTexts<typeof import("../../../scenes/price")>;
