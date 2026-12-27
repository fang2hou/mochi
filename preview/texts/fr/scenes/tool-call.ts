import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { call: "Météo consultée", found: "Lyon", value: "Soleil, 18 °C" },
} satisfies FurtherTexts<typeof import("../../../scenes/tool-call")>;
