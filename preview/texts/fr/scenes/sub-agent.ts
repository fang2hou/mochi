import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["Réserver hôtel", "Prendre billets"],
} satisfies FurtherTexts<typeof import("../../../scenes/sub-agent")>;
