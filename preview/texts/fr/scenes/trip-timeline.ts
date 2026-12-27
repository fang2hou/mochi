import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { train: "Train pour Nantes", meeting: "Réunion" },
} satisfies FurtherTexts<typeof import("../../../scenes/trip-timeline")>;
