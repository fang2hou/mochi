import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    scene: "Conversation en direct",
    sceneNote:
      "On peut couper la parole à l’agent ou presser Échap pour quitter le mode vocal. Le son est simulé dans cette démo.",
    states: "États",
    statesNote:
      "Transmettez le niveau audio et la transcription en direct depuis votre client vocal.",
    names: {
      connecting: "Connexion",
      listening: "Écoute",
      thinking: "Réflexion",
      speaking: "Parole",
    },
    question: [["Quand arrive"], [" la commande", " la commode"], [" ?"]],
    answer: ["Le quinze", " janvier", " au matin."],
  },
} satisfies FurtherTexts<typeof import("../../demos/voice-conversation")>;
