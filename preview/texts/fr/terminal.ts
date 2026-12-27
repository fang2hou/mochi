import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    scene: "Sortie en direct",
    sceneNote:
      "La sortie défile avec les nouvelles lignes tant que vous ne remontez pas.",
    failed: "Échec",
    done: "Terminé",
    doneNote:
      "Une commande terminée se replie sur une ligne ; cliquez dessus pour lire toute la sortie.",
    running: "En cours",
    again: "Rejouer",
    quiet: "Sans sortie",
    importing: "Import des notes de frais de décembre dans la comptabilité",
    imported: "Notes de frais de décembre importées dans la comptabilité",
    checked:
      "Le total des justificatifs ne correspond pas aux montants importés",
    cleaned: "Fichiers temporaires supprimés",
  },
} satisfies FurtherTexts<typeof import("../../demos/terminal")>;
