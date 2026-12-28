import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    back: "Tout est rétabli",
    strip: "30 derniers jours",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/status-page")>;
