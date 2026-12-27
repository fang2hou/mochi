import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { words: "C’est prêt !", good: "Bien" },
} satisfies FurtherTexts<typeof import("../../../scenes/message")>;
