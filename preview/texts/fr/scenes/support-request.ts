import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "Ce n’est pas le bon mug.",
    answer: "Le bon est en route.",
    customer: "Élise",
    me: "Thomas",
    waiting: "En attente",
    solved: "Résolu",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/support-request")>;
