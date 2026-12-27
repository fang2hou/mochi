import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "班次",
    earlier: "提早 30 分鐘",
    later: "延後 30 分鐘",
    dearer: "+NT$140",
    cheaper: "−NT$140",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/alternatives")>;
