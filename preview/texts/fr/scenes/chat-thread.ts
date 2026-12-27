import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "Ça ouvre à 11 h 30.",
    question: "Même sous la pluie ?",
    answer: "Oui, par le passage",
    more: "on reste au sec.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/chat-thread")>;
