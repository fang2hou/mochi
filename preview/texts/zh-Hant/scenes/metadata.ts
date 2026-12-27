import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    when: ["時間", "週五 18:00", "週五 19:00"],
    where: ["地點", "巷口披薩店"],
    who: ["人數", "共 12 人"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/metadata")>;
