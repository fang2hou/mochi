import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    label: "Badge personnalisé",
    labelNote: "Passez badge pour remplacer le libellé « Échec » par défaut.",
    usage: "Impossible de charger la consommation",
    offline: "Hors ligne",
    kept: "Vos modifications restent sur cet appareil et seront synchronisées dès le retour de la connexion",
    scene: "Échec d’export",
    sceneNote:
      "Indiquez clairement ce qui a échoué et proposez tout de suite de quoi relancer.",
    retry: "Réessayer",
    failed:
      "Impossible d’exporter le compte rendu. Vérifiez votre connexion puis réessayez.",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-banner")>;
