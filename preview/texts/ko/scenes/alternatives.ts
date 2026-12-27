import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "열차",
    earlier: "30분 일찍",
    later: "30분 늦게",
    dearer: "+₩5,000",
    cheaper: "−₩5,000",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/alternatives")>;
