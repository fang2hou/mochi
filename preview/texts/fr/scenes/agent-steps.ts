import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: ["Invitations envoyées", "Liste vérifiée", "Plan de table prêt"],
    now: "Impression des badges",
    then: "Badges imprimés",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/agent-steps")>;
