import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shop: "Librairie L’Écume",
    message: "Merci pour tout !",
    giver: "Clara",
    currency: "EUR",
    amount: 50,
    purchase: 18.5,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/gift-card")>;
