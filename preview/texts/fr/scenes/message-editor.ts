import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    words: ["Point", "lundi", "vendredi", ""],
    cancel: "Annuler",
    send: "Envoyer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/message-editor")>;
