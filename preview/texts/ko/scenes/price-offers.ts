import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "판매처 두 곳",
    near: "원두상회",
    far: "한결마켓",
    shipping: "배송비",
    prices: { near: 48000, far: 45000 },
    shippings: { near: 0, far: 5000 },
    write: (amount) =>
      amount < 0
        ? `−₩${(-amount).toLocaleString("ko-KR")}`
        : `₩${amount.toLocaleString("ko-KR")}`,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/price-offers")>;
