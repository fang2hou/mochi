import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "On apporte quoi ?",
    one: "Croissants",
    other: "Fruits",
    own: "Autre chose…",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/questionnaire")>;
