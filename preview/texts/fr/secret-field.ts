import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Base",
    saved: "Déjà enregistrée",
    invalid: "Clé refusée",
    disabled: "Désactivé",
    sizes: "Tailles",
    key: "Clé API",
    save: "Enregistrer",
    refused:
      "Le serveur a refusé cette clé. Vérifiez qu’elle a été copiée en entier.",
    doNote: "Les quatre derniers caractères suffisent à identifier une clé.",
    dontNote: "Une clé enregistrée n’est plus jamais réaffichée en entier.",
    advice: "Bonnes pratiques",
  },
} satisfies FurtherTexts<typeof import("../../demos/secret-field")>;
