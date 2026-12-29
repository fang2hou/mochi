import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Les chiffres tabulaires gardent une largeur fixe au fil des secondes.",
    hours: "Plus d’une heure",
    stopped: "Arrêté",
    stoppedNote: "Passez until pour figer le compteur à un horodatage de fin.",
    minutes: "Minutes écoulées",
    minutesNote:
      'Avec unit="minutes", affiche des minutes entières et se met à jour chaque minute.',
    languages: "Autres langues",
    scene: "Chronomètre d’enregistrement",
    sceneNote: "",
    paused: "En pause",
    recording: "Enregistrement",
    resume: "Reprendre",
    pause: "Pause",
  },
} satisfies FurtherTexts<typeof import("../../demos/elapsed-time")>;
