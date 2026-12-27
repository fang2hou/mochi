import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    document: "從文件擷取重點",
    documentNote: "點選任一項目即可檢視原文出處。",
    kinds: "需求、限制與待確認問題",
    kindsNote: "plays 用於對應錄音中的時間點，open 則標示尚無解答的問題。",
    plain: "不附出處連結",
    lease: "民生東路辦公室租約.pdf",
    leaseTitle: "房屋租賃契約",
    rent: "月租 NT$45,000",
    rentPlace: "第 1 頁",
    rentWords: "每月租金：NT$45,000",
    notice: "三個月前通知解約",
    noticePlace: "第 3 頁",
    noticeWords: "提前終止通知期：3 個月",
    found: "摘自租約",
    call: "摘自通話",
    wish: "需求",
    limit: "限制",
    question: "待確認",
    light: "採光良好，放得下兩張辦公桌",
    budget: "每月預算上限 NT$48,000",
    parking: "是否有附停車位？",
  },
} satisfies FurtherTexts<typeof import("../../demos/finding-list")>;
