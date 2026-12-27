import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    lazy: "Chargement différé",
    lazyNote:
      "Survoler le bouton précharge l’éditeur pour qu’il s’ouvre aussitôt, sans afficher de skeleton.",
    write: "Commencez à écrire ici.",
    closed: "Éditeur fermé.",
    close: "Fermer",
    edit: "Modifier",
  },
} satisfies FurtherTexts<typeof import("../../demos/lazy-module")>;
