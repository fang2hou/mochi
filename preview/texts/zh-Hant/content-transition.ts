import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    loading: "載入骨架切換",
    loadingNote: "傳入 loading 與對應版面的 skeleton，切換時不會閃爍。",
    reload: "重新載入",
    swap: "內容淡入淡出",
    swapNote:
      "ContentTransition 會在切換畫面時淡入淡出並平滑調整高度，轉場中途再次切換也能自然銜接。",
    plan: "方案",
    names: { light: "個人版", team: "團隊版", company: "企業版" },
    facts: {
      light: [
        ["人數上限", "1 人"],
        ["歷史紀錄", "30 天"],
      ],
      team: [
        ["人數上限", "最多 20 人"],
        ["歷史紀錄", "1 年"],
        ["共用權限", "僅限團隊內部"],
        ["客服支援", "電子郵件"],
      ],
      company: [
        ["人數上限", "無上限"],
        ["歷史紀錄", "無期限"],
        ["共用權限", "團隊內外部皆可"],
      ],
    },
    below: "方案隨時都可以變更。",
  },
} satisfies FurtherTexts<typeof import("../../demos/content-transition")>;
