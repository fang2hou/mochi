import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    failed: "1 test a échoué",
    fixed: "Arrondi corrigé",
    now: "Nouveau test en cours",
    then: "Tous les tests passent",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/coding-with-agent")>;
