import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    lamp: "檯燈",
    note: "鼠尾草綠",
    price: "NT$780",
    shipping: "運費",
    shippingPrice: "NT$60",
    free: "免費",
    sum: "NT$840",
    freeSum: "NT$780",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/order-summary")>;
