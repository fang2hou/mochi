import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    cake1: "Gâteau livré",
    cake2: "Déjà coupé",
    cake3: "Tout mangé",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/timeline")>;
