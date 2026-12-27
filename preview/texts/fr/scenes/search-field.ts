import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "Logo",
    files: ["Logo esquisse", "Logo blanc", "Logo facture"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/search-field")>;
