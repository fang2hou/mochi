import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    groups: "基本用法",
    counted: "顯示數量",
    disabled: "停用",
    scene: "檢查清單",
    groupsNote: "",
    own: "自訂觸發按鈕",
    ownNote:
      "任何按鈕都能當作觸發按鈕。放入 CollapsibleIcon 後，兩個箭頭會隨展開與收合轉向。",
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
    file: "服務合約",
    fileState: "第4版，12月17日更新",
    by1: "林雅筑",
    change1: "將生效日改為4月1日",
    at1: "12月17日",
    by2: "陳冠宇",
    change2: "將付款方式改為每月月底結算",
    at2: "12月15日",
    by3: "張承翰",
    change3: "將解約通知期延長為60天",
    at3: "12月11日",
  },
} satisfies FurtherTexts<typeof import("../../demos/collapsible")>;
