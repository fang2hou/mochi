import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    badge: "Badge perdu ?",
    badgeAnswer: "Voir l’accueil.",
    leave: "Poser un congé ?",
    leaveAnswer: "Prévenir la veille.",
    costs: "Notes de frais ?",
    costsAnswer: "Avec la paie.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/accordion")>;
