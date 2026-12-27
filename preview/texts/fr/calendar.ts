import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Les mois, le premier jour de la semaine et les week-ends suivent automatiquement la langue de la page.",
    range: "Dates min et max",
    rangeNote:
      "Vous pouvez restreindre le choix à une plage précise, par exemple les deux prochaines semaines.",
    noClear: "Sans bouton effacer",
    locales: "Locale spécifique",
    localesNote:
      "Ne passez locale que si le calendrier doit utiliser une autre langue ou région que le reste de la page.",
    locale: "Langue et région",
    date: "Date",
  },
} satisfies FurtherTexts<typeof import("../../demos/calendar")>;
