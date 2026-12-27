import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "兩家比價",
    near: "青焙選物",
    far: "開木市集",
    shipping: "運費",
    prices: { near: 680, far: 620 },
    shippings: { near: 0, far: 100 },
    write: (amount) => (amount < 0 ? `−NT$${-amount}` : `NT$${amount}`),
  },
} satisfies FurtherTexts<typeof import("../../../scenes/price-offers")>;
