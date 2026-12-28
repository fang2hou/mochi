import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    even: "統一字重",
    evenNote:
      "加上 uniform 可讓所有項目使用相同字重，適合放在標題下方作為低調的作者或日期列。",
    counts: "數值與單位",
    kindsNote:
      "簡短資訊列請用 InlineMeta，帶標籤的數字統計用 InlineCounts，雙欄鍵值表則用 DescriptionList。",
    person: "許雅筑",
    team: "產品規劃部",
    place: "臺北",
    meetings: "會議",
    hours: "小時",
    tasks: "待辦事項",
    compare: "設計準則",
    spaced: "只用間距與字重區分各個項目。",
    barred: "避免穿插直線或圓點分隔符，以免干擾數值閱讀。",
    scene: "最近文件",
    rows: [
      ["Q2 營運計畫", "許雅筑", "12月17日", "3 頁"],
      ["客戶問卷調查結果", "陳冠宇", "12月16日", "12 頁"],
      ["新人報到指南", "黃詩涵", "12月12日", "28 頁"],
    ],
    documents: "文件",
    comments: "留言",
    open: "待處理",
    stacked: "API 參數",
    stackedNote:
      '較長的內容可使用 layout="stacked"，並將巢狀欄位放進 Collapsible。',
    required: "必填",
    customer: "接收請款單的客戶",
    due: "最後付款日，未填寫時為開立後 30 天",
    address: "帳單地址，未填寫時使用客戶地址",
    fields: "地址子欄位",
    city: "縣市與鄉鎮市區",
    postal: "不含空格或連字號的郵遞區號",
  },
} satisfies FurtherTexts<typeof import("../../demos/metadata")>;
