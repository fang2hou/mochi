import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    failed: "Non envoyé",
    again: "Réessayer",
    lines: [
      "Bonjour Mme Moreau,",
      "Voici notre devis.",
      "À votre disposition.",
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/error-banner")>;
