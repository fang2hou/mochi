import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    path: ["東京都", "澀谷區", "神宮前"],
    names: ["神南", "神宮前", "澀谷", "代代木", "惠比壽"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/address-field")>;
