import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    usage: "Impossible de charger la consommation",
    scene: "Échec d’export",
    sceneNote:
      "Indiquez clairement ce qui a échoué et proposez tout de suite de quoi relancer.",
    retry: "Réessayer",
    failed: "Impossible d’exporter le compte rendu",
    failedNote: "Vérifiez votre connexion puis réessayez.",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-banner")>;
