import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "Envoyer à tout le monde ?",
    text: "128 personnes recevront un e-mail.",
    cancel: "Annuler",
    send: "Envoyer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dialog")>;
