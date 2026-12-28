import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    a: "Camille Moreau",
    b: "Inès Chevalier",
    c: "Théo Marchand",
    d: "Julien Lefèvre",
    three: "3 personnes",
    four: "4 personnes",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/team")>;
