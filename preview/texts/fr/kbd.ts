import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    combined: "Combinaisons",
    one: "Touche seule",
    scene: "Liste de raccourcis",
    sceneNote:
      "Passez mod pour afficher ⌘ sur les appareils Apple et Ctrl partout ailleurs.",
    open: "Ouvrir la recherche",
    undo: "Annuler",
    redo: "Rétablir",
    up: "Monter le paragraphe",
    close: "Fermer",
  },
} satisfies FurtherTexts<typeof import("../../demos/kbd")>;
