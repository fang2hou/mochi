import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    done: "Tout est traité. Pause café.",
    short: "Tout est fait.",
    write: "Écrire un e-mail",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/empty-state")>;
