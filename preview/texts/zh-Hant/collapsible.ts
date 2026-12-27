import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    groups: "基本用法",
    counted: "顯示數量",
    disabled: "停用",
    scene: "檢查清單",
    groupsNote: "",
    own: "自訂觸發按鈕",
    ownNote: "可傳入任意按鈕作為觸發元素。",
    list: "檢查清單",
    contract: "合約",
    c1: "確認合約起始日",
    c2: "付款條件",
    c3: "解約條款",
    running: "維運作業",
    r1: "緊急聯絡窗口",
    r2: "異常通報流程",
    other: "其他",
    nothing: "尚無項目",
    count: (count) => String(count),
    history: "變更紀錄",
    historyText:
      "許雅筑於 12月17日修改了起始日期；陳冠宇於 12月15日新增了付款條件。",
  },
} satisfies FurtherTexts<typeof import("../../demos/collapsible")>;
