import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "Plan.pdf",
    open: "Ouvrir",
    copy: "Copier",
    print: "Imprimer",
    remove: "Supprimer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/context-menu")>;
