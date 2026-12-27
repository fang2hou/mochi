import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { call: "已查詢天氣", found: "臺北", value: "晴朗，22°C" },
} satisfies FurtherTexts<typeof import("../../../scenes/tool-call")>;
