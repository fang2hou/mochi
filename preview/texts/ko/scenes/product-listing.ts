import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    save: "찜하기",
    sweater: "램스울 스웨터",
    shirt: "옥스퍼드 셔츠",
    beanie: "리브 비니",
    currency: "KRW",
    prices: [98000, 69000, 32000],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/product-listing")>;
