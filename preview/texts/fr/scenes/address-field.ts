import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    path: ["Tokyo", "Shibuya", "Jingumae"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/address-field")>;
