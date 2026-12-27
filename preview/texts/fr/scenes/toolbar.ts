import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bar: "Mise en forme",
    bold: "Gras",
    italic: "Italique",
    underline: "Souligné",
    strike: "Barré",
    list: "Liste",
    link: "Lien",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toolbar")>;
