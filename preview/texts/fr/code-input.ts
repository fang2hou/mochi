import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    four: "Quatre chiffres",
    letters: "Lettres et chiffres",
    check: "Vérification du code",
    checkNote:
      "Essayez 482913 puis n’importe quel autre code : après une erreur, le chiffre suivant commence une nouvelle saisie.",
    app: "Application d’authentification",
    appNote:
      'Avec source="authenticator", les gestionnaires de mots de passe peuvent remplir le code, sinon ils n’interviennent pas sur ce champ.',
    paste: "Avec bouton de collage",
    pasteNote:
      'Avec pasteButton, un bouton après les cases colle le code copié et les gestionnaires de mots de passe n’interviennent pas, même avec source="authenticator".',
    appHint:
      "Entrez le code à 6 chiffres de votre application d’authentification",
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
