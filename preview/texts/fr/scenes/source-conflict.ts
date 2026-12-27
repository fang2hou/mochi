import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    question: "Combien à dîner ?",
    list: "Liste",
    call: "Appel",
    twelve: "12",
    fifteen: "15",
    use: "Retenir",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/source-conflict")>;
