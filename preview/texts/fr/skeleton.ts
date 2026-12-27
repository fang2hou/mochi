import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    preparing: "À venir",
    ready: "Confirmée",
    shape: "Formes",
    scene: "Liste en chargement",
    sceneNote:
      "Calibrez les barres sur la taille des lignes attendues pour éviter tout décalage de mise en page.",
    show: "Afficher le contenu",
    back: "Revenir au chargement",
    compare: "Superposer",
    first: "Lancement version 2",
    second: "Bilan mensuel",
    third: "Effectifs T3",
    sato: "Clara Moreau",
    takahashi: "Lucas Bernard",
    nakamura: "Inès Laurent",
  },
} satisfies FurtherTexts<typeof import("../../demos/skeleton")>;
