import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { scan: "收據.pdf" },
} satisfies FurtherTexts<typeof import("../../../scenes/file-drop")>;
