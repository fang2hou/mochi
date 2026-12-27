import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    path: ["東京都", "澀谷區", "神宮前"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/address-field")>;
