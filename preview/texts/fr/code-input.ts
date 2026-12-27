import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    four: "Quatre chiffres",
    letters: "Lettres et chiffres",
    check: "Vérification du code",
    checkNote:
      "Essayez 482913 puis n’importe quel autre code : après une erreur, le chiffre suivant commence une nouvelle saisie.",
    label: "Code de vérification",
    sent: "Code envoyé à camille@example.com",
    wrong: "Ce code est incorrect",
    right: "Votre adresse est confirmée",
    hidden: "Chiffres masqués",
    pin: "Code PIN",
    disabled: "Désactivé",
    seat: "Code de réservation",
    again: "Recommencer",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-input")>;
