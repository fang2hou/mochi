import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { rest: "Pause", later: ["5 minutes", "10 minutes"], more: "Ajouter" },
} satisfies FurtherTexts<typeof import("../../../scenes/portal-host")>;
