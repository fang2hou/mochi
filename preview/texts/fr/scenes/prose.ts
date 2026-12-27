import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "Des réunions qui finissent à l’heure",
    text: "Écrivez en une phrase ce qui aura changé à la sortie.",
    mark: "ce qui aura changé à la sortie",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/prose")>;
