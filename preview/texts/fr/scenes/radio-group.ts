import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    post: ["Standard", "Livré sous trois jours"],
    fast: ["Express", "Livré demain matin"],
    pick: ["Retrait", "Prêt à l’accueil aujourd’hui"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/radio-group")>;
