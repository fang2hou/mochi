import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    comment: "400 étoiles, puis le car repart.",
    answer: "Je peux vous citer ?",
    like: "J’aime",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/comments")>;
