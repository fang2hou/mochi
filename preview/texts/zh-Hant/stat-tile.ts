import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    compared: "較上月變化",
    comparedNote:
      "better用來指定上升或下降何者為佳。未指定時，變化會以中性呈現。",
    orders: "訂單數",
    returns: "退貨數",
    visitors: "訪客數",
    since: "較上月",
    basic: "基本用法",
    main: "主要指標",
    noted: "附加說明",
    long: "較長數值",
    loading: "載入中",
    mainNote: "傳入 primary 強調關鍵指標，同一組內最多標示一項。",
    loadingNote: "載入時會維持原有高度，不會造成周圍內容版面位移。",
    figures: "指標群組",
    month: "本月概況",
    made: "新增文件",
    items: "份",
    time: "使用時數",
    change: "成長 12%",
    hours: "小時",
    cost: "費用",
    toggle: "切換載入狀態",
    spent: "NT$12,400",
  },
} satisfies FurtherTexts<typeof import("../../demos/stat-tile")>;
