import type { ReactNode } from "react";
import { PaymentCard } from "../../registry/ui/payment-card";
import { ApplePayMark } from "../../registry/ui/payment-marks";
import {
  AlipayMark,
  WeChatPayMark,
} from "../../registry/ui/payment-marks-china";
import { PayPayMark } from "../../registry/ui/payment-marks-japan";
import {
  PaymentMethod,
  type PaymentMethodKind,
  PaymentMethodList,
} from "../../registry/ui/payment-method";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./payment-method.css";

export const texts = defineTexts({
  ja: { saved: "Visa 下4桁 4242", wallet: "paypay", cash: "コンビニ決済" },
  zh: { saved: "尾号 4242 的 Visa 卡", wallet: "wechat-pay", cash: "门店付款" },
  en: {
    saved: "Visa ending 4242",
    wallet: "apple-pay",
    cash: "Cash at a store",
  },
});

const nothing = () => undefined;

const marks: Readonly<Partial<Record<string, ReactNode>>> = {
  "apple-pay": <ApplePayMark />,
  paypay: <PayPayMark />,
  "wechat-pay": <WeChatPayMark />,
  alipay: <AlipayMark />,
};

export default function PaymentMethodScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="payment-method" beat={beat} ground="desk">
      <PaymentMethodList
        value={beat === 1 ? "wallet" : "saved"}
        onValueChange={nothing}
        byLocale={false}
      >
        <PaymentMethod
          value="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name={t.saved}
        />
        <PaymentMethod
          value="wallet"
          kind={t.wallet as PaymentMethodKind}
          mark={marks[t.wallet]}
        />
        <PaymentMethod value="cash" kind="cash" name={t.cash} />
      </PaymentMethodList>
    </Scene>
  );
}
