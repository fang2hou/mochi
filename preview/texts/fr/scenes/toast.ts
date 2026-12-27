import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { copied: "Lien copié", saved: "Note enregistrée" },
} satisfies FurtherTexts<typeof import("../../../scenes/toast")>;
