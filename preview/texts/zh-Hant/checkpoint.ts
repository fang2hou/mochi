import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    withReturn: "附還原動作",
    scene: "還原至檢查點",
    sceneNote: "點擊還原會立即回退，不跳出確認對話方塊，並提供復原按鈕。",
    plain: "基本用法",
    long: "長標籤文字",
    name: "依部門拆開表格之前",
    longName: "10 至 12 月業績表改為依部門拆分前（原為全公司合計）",
    returned: "已還原至依部門拆開表格之前",
    undo: "復原",
    ask1: "幫我把 10 到 12 月的業績整理成一張表。",
    answer1: "這是各月份的業績總表。12 月表現最好，比 10 月成長了 14%。",
    ask2: "再幫我依部門拆開來看。",
    answer2: "已依部門拆列如下，其中業務一部貢獻了超過一半的成長。",
  },
} satisfies FurtherTexts<typeof import("../../demos/checkpoint")>;
