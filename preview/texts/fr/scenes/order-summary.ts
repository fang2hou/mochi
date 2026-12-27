import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    lamp: "Lampe de bureau",
    note: "Sauge",
    price: "42 €",
    shipping: "Livraison",
    shippingPrice: "4 €",
    free: "offerte",
    sum: "46 €",
    freeSum: "42 €",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/order-summary")>;
