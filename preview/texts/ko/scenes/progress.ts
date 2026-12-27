import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "3분기 보고서.pdf",
    left: ["40초 남음", "25초 남음", "10초 남음"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/progress")>;
