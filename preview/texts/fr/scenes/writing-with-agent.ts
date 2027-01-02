import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "Nous vous témoignons notre profonde gratitude.",
    after: "Merci de votre confiance.",
    take: "Prendre cette phrase",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/writing-with-agent")>;
