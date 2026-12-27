import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { sales: "Ventes du mois", before: "42 180 €", after: "43 865 €" },
} satisfies FurtherTexts<typeof import("../../../scenes/text-morph")>;
