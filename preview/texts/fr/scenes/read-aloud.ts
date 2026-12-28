import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { answer: "La salle est libre vendredi." },
} satisfies FurtherTexts<typeof import("../../../scenes/read-aloud")>;
