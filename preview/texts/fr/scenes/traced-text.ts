import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    statement: "Ouverture le 3 juin.",
    source: "Réunion",
    before: "Parfait, ",
    words: "va pour le 3 juin",
    after: " !",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/traced-text")>;
