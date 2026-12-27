import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    statesNote:
      "滑鼠移入或點擊圓環可查看 token 明細；用量達 80% 會轉為琥珀色，達 95% 轉為紅色。",
    enough: "Context 用量",
    low: "接近上限",
    full: "即將額滿",
    conversation: "對話紀錄",
    files: "附件",
    instructions: "系統指示",
    lowNote: "移除不再用到的附件，可延長對話可用空間。",
    fullNote:
      "下一則回覆起會自動摘要較早的訊息。若需要保留完整原句，建議帶上重點另開新對話。",
  },
} satisfies FurtherTexts<typeof import("../../demos/context-meter")>;
