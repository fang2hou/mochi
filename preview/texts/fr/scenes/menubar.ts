import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    menus: ["Fichier", "Édition", "Affichage"],
    items: ["Annuler", "Rétablir", "Rechercher…"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/menubar")>;
