import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { lunch: "On déjeune ?", no: "Après", yes: "Partant" },
} satisfies FurtherTexts<typeof import("../../../scenes/button-pair")>;
