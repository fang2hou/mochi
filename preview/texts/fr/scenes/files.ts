import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    photo: "Terrasse.jpg",
    plan: "Plan.pdf",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/files")>;
