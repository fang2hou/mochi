import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { bell: "Alertes", quiet: "Muet", until: "Jusqu’à 18 h" },
} satisfies FurtherTexts<typeof import("../../../scenes/popover")>;
