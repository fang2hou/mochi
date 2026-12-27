import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    agent: "Agent",
    subAgent: "Sous-agent",
    thinking: "Réflexion",
    voice: "Voix",
    sizes: "Tailles",
    other: "Agent sans marque",
    otherNote:
      "À utiliser pour un agent sans logo propre affiché à côté de logos de produits.",
    scene: "Modes de l’agent",
    write: "Reformuler",
    split: "Déléguer",
    think: "Raisonner",
    talk: "Parler",
    advice: "Bonnes pratiques",
    adviceDo:
      "Utilisez partout la même icône d’agent pour signaler les contenus produits par l’IA.",
    adviceDont:
      "Ne mélangez pas étoiles, robots et cerveaux d’une fonctionnalité IA à l’autre.",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-icons")>;
