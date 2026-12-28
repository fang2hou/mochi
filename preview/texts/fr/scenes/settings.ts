import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    mentions: "Mentions",
    night: "Silence la nuit",
    weekly: "Résumé hebdo",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/settings")>;
