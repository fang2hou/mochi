import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "Emma Faure",
    first: "Le point de vendredi",
    second: "passe à 15 h.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/skeleton")>;
