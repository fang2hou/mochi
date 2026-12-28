import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    read: "Moyenne",
    readNote:
      "Les étoiles sont arrondies au demi-point près et count affiche la moyenne exacte à côté.",
    single: "Un seul avis",
    give: "Donner une note",
    howWas: "Que pensez-vous de cette chemise ?",
    sizes: "Tailles",
    none: "Aucune note",
    disabled: "Désactivé",
    shirt: "Chemise en lin",
  },
} satisfies FurtherTexts<typeof import("../../demos/rating")>;
