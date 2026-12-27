import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { saved: "Visa 末四碼 4242", wallet: "alipay", cash: "超商代碼" },
} satisfies FurtherTexts<typeof import("../../../scenes/payment-method")>;
