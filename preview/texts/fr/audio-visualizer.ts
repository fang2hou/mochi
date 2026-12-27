import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    silent: "Silence",
    quiet: "Voix basse",
    loud: "Voix forte",
    slider: "Avec curseur",
    scene: "En train de parler",
    sceneNote:
      "Les barres s’animent depuis le centre selon le volume de la voix et s’aplatissent au silence. Si la réduction des animations est activée, une barre fixe s’affiche.",
    speak: "Parler",
    states: "Niveau",
    level: "Niveau",
  },
} satisfies FurtherTexts<typeof import("../../demos/audio-visualizer")>;
