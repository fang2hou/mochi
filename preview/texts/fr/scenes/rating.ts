import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { question: "Que pensez-vous de cette chemise ?" },
} satisfies FurtherTexts<typeof import("../../../scenes/rating")>;
