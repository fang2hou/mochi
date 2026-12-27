import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    total: "以實付總額排序",
    totalNote:
      "傳入標價與各項費用後，總額最低的賣場會排在第一，而非標價最低的那家。",
    notes: "顯示到貨時間",
    gone: "商品售完",
    goneNote: "gone 用來說明無法選購的原因，並將該筆報價移到最後。",
    label: "三家賣場的檯燈報價",
    lampStore: "日日燈室",
    market: "開木市集",
    home: "禾屋生活",
    shipping: "運費",
    tax: "包裝費",
    tomorrow: "明天送達",
    friday: "週五送達",
    soldOut: "已售完",
    prices: { lampStore: 780, market: 730, home: 820 },
    shippings: { lampStore: 60, market: 130, home: 60 },
    taxes: { lampStore: 40, market: 40, home: 40 },
    write: (amount) => (amount < 0 ? `−NT$${-amount}` : `NT$${amount}`),
  },
} satisfies FurtherTexts<typeof import("../../demos/price-offers")>;
