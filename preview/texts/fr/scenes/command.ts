import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    query: "not",
    items: ["Notes de réunion", "Notifications", "Nouvelle note"],
    group: "Résultats",
    shortcutKeys: ["M", "G", "T"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/command")>;
