import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "Devis.pdf",
    more: "Plus",
    rename: "Renommer",
    share: "Partager",
    copy: "Dupliquer",
    remove: "Supprimer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/menu")>;
