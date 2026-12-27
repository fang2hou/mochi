import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    names: ["Produit", "Ressources"],
    items: ["Guides", "Formations", "Centre d’aide"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/navigation-menu")>;
