import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "標示欄位位置",
    basicNote:
      "將 DocumentRegion 的 id 傳入 place，即可在對應位置畫上螢光標記。",
    close: "局部放大",
    closeNote: '設定 zoom="close" 時，切換標記會自動移至該處並放大顯示。',
    slip: "感熱紙收據",
    picture: "在圖片上標示區域",
    pictureNote: "透過 box 以圖片百分比指定 left、top、width 與 height。",
    invoice: "請款單",
    issuer: "杉嶼紙業股份有限公司",
    number: "單號",
    numberValue: "2026-118",
    due: "付款期限",
    dueValue: "2027年1月15日",
    amount: "金額",
    amountValue: "NT$12,800",
    thanks: "感謝您的惠顧。",
    receipt: "交易明細",
    shop: "街角小館",
    lunch: "商業午餐",
    lunchPrice: "NT$280",
    coffee: "美式咖啡",
    coffeePrice: "NT$60",
    total: "合計",
    totalValue: "NT$340",
    plan: "平面圖",
    quiet: "專注室",
    kitchen: "茶水間",
  },
} satisfies FurtherTexts<typeof import("../../demos/document-view")>;
