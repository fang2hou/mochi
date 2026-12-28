import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { scan: "영수증.pdf" },
} satisfies FurtherTexts<typeof import("../../../scenes/file-drop")>;
