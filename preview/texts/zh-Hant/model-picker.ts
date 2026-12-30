import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "僅選模型",
    effort: "模型與推理強度",
    effortNote: "切換選項時觸發元素會維持固定寬度，不會推擠旁邊的按鈕。",
    disabled: "停用狀態",
    standard: "標準",
    standardNote: "適合日常工作",
    fast: "快速",
    fastNote: "簡短問題快速回覆",
    deep: "深入",
    deepNote: "遇到複雜任務會多花一點時間思考",
    short: "低",
    shortNote: "立即回覆",
    medium: "中",
    mediumNote: "依問題難度調整推理強度",
    long: "高",
    longNote: "針對難題反覆檢查推論結果",
  },
} satisfies FurtherTexts<typeof import("../../demos/model-picker")>;
