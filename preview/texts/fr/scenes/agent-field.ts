import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    phone: "Téléphone",
    value: "71 01 78",
    other: "71 01 73",
    asks: "Le dernier chiffre est-il un 8 ou un 3 ?",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/agent-field")>;
