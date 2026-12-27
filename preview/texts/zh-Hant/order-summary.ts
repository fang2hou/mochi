import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "列出金額明細",
    changed: "總金額變動",
    changedNote:
      "改選其他配送方式後，可用 before 在新總額旁保留原本的金額作對照。",
    several: "多項商品",
    severalNote: "總額下方的 note 適合說明事後回饋的點數或另行支付的費用。",
    lamp: "圓頂小檯燈",
    lampNote: "鼠尾草綠，數量 1",
    lampPrice: "NT$780",
    bulb: "備用燈泡",
    bulbNote: "暖白光，數量 2",
    bulbPrice: "NT$100",
    shipping: "運費",
    shippingPrice: "NT$60",
    fast: "快捷宅配",
    fastPrice: "NT$140",
    tax: "禮品包裝",
    taxPrice: "NT$40",
    taxPriceSeveral: "NT$50",
    sum: "NT$880",
    fastSum: "NT$960",
    severalSum: "NT$990",
    points: "送達後將回饋價值 NT$30 的點數。",
  },
} satisfies FurtherTexts<typeof import("../../demos/order-summary")>;
