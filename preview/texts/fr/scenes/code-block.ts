import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { copy: "Copier", what: "Café", where: "Accueil" },
} satisfies FurtherTexts<typeof import("../../../scenes/code-block")>;
