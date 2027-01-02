import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    asked: "Déclare mes frais",
    reading: "Lecture des reçus",
    done: "7 reçus déclarés",
    placeholder: "Votre message",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/chat")>;
