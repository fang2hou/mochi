import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    path: ["Tokyo", "Shibuya", "Jingumae"],
    names: ["Jinnan", "Jingumae", "Shibuya", "Yoyogi", "Ebisu"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/address-field")>;
