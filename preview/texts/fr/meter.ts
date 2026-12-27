import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    withLabel: "Avec libellé et valeur",
    tones: "Teintes",
    tonesNote:
      "Utilisez Meter pour une part d’un quota fixe, et Progress pour une tâche qui avance.",
    usage: "Utilisation",
    scene: "Espace de stockage",
    sceneNote: "Chaque catégorie dispose d’un quota de 50 Go.",
    audio: "Enregistrements",
    attached: "Pièces jointes",
    exported: "Exports",
  },
} satisfies FurtherTexts<typeof import("../../demos/meter")>;
