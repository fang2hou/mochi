import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bell: "通知",
    quiet: "勿擾中",
    until: "至 18:00",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/popover")>;
