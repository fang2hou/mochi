import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    asking: "Accès au micro",
    listening: "Écoute en cours",
    refused: "Accès refusé",
    silent: "Aucune voix détectée",
    broken: "Interrompu",
    sample: "Réserve une salle de réunion pour demain.",
    scene: "Dictée en direct",
    sceneNote:
      "Les mots provisoires s’affichent en ton atténué jusqu’à leur validation, et le texte reste modifiable avant envoi. Cette démo n’enregistre aucun son.",
    pieces: [
      ["Trouve une"],
      [" salle de réunion", " salle de rayon"],
      [" libre"],
      [" vendredi"],
      [" après-midi."],
    ],
    states: "États",
    statesNote:
      "Si la dictée coupe au milieu d’une phrase, les mots déjà transcrits restent dans le champ.",
    heard: "Interrompu avec texte",
  },
} satisfies FurtherTexts<typeof import("../../demos/dictation")>;
