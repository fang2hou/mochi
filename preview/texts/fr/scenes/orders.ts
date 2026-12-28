import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bowl: "Bol bleu",
    cup: "Tasse en grès",
    pack: "À traiter",
    way: "En route",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/orders")>;
