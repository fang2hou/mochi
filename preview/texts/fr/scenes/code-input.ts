import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { label: "Code de vérification", done: "Confirmé" },
} satisfies FurtherTexts<typeof import("../../../scenes/code-input")>;
