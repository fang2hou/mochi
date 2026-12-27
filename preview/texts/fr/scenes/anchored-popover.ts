import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    text: ["À rendre ", "vendredi", " à midi."],
    more: ["Signer à l’accueil,", "puis monter le dossier."],
    note: "Pas lundi ?",
    send: "Envoyer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/anchored-popover")>;
