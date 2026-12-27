import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    caret: "Curseur texte",
    caretNote:
      "Caret dessine un curseur de 2 px dans un champ qui s’agrandit au fil de la saisie.",
    start:
      "Nous lançons le 10 mars\net prévoyons deux présentations clients en février.",
    memo: "Notes",
  },
} satisfies FurtherTexts<typeof import("../../demos/caret")>;
