import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    dark: "Mode sombre",
    search: "Recherche rapide",
    drafts: "Brouillon commun",
    isNew: "Nouveau",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/changelog")>;
