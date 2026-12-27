import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    reload: "Actualiser",
    each: "Langues intégrées",
    eachNote:
      "Les libellés natifs des composants existent en français, anglais, japonais, chinois et coréen, avec les formats de date associés.",
    change: "Choisir la langue",
    changeNote:
      "Enveloppez l’application dans UiTextProvider pour fixer la langue globale, ou remplacez un libellé précis par prop.",
    language: "Langue",
    one: "Remplacer un seul libellé",
    without: "Sans provider",
  },
} satisfies FurtherTexts<typeof import("../../demos/ui-text")>;
