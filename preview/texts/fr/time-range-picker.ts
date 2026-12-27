import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    lang: "fr",
    langs: "Langues",
    langsNote:
      "Modifier l’heure de début décale l’heure de fin pour conserver la durée. PageUp et PageDown avancent ou reculent d’une heure.",
    unset: "Sans sélection",
    unsetNote:
      "Passez unselected pour démarrer sans horaire choisi ; range définit l’heure visible à l’ouverture des listes.",
    scene: "Date et horaire",
    sceneNote:
      "Combinez-le avec Calendar pour choisir un jour et un créneau dans le même panneau.",
  },
} satisfies FurtherTexts<typeof import("../../demos/time-range-picker")>;
