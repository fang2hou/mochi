import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "Envoyer la facture ?",
    yes: "Envoyer",
    no: "Attendre",
    done: "Envoyée",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/approval")>;
