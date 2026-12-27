import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "行李箱",
    small: "登機箱",
    large: "遠行箱",
    weight: "重量",
    smallWeight: "2.1 kg",
    largeWeight: "3.6 kg",
    days: "天數",
    smallDays: "3天",
    largeDays: "10天",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/comparison")>;
