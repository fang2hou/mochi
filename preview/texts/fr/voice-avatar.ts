import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    scene: "États",
    sceneNote:
      "Le mochi reste blanc à l’écoute, lève les yeux pendant la réflexion et prend la couleur d’accent du thème en remuant la bouche quand il parle.",
    connecting: "Connexion",
    listening: "Écoute",
    thinking: "Réflexion",
    speaking: "Parole",
    states: "États",
    muted: "Micro coupé",
    atRest: "Au repos",
    sizes: "Tailles",
  },
} satisfies FurtherTexts<typeof import("../../demos/voice-avatar")>;
