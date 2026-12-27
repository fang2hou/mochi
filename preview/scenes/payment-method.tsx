import type { ReactNode } from "react";
import { PaymentCard } from "../../registry/ui/payment-card";
import {
  AlipayMark,
  ApplePayMark,
  networkMarks,
  PayPayMark,
  WeChatPayMark,
} from "../../registry/ui/payment-marks";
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

const wallets: Readonly<Record<string, ReactNode>> = {
  "apple-pay": <ApplePayMark />,
  paypay: <PayPayMark />,
  alipay: <AlipayMark />,
  "wechat-pay": <WeChatPayMark />,
};

const nothing = () => undefined;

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
          mark={
            <PaymentCard
              size="mini"
              network="visa"
              last4="4242"
              marks={networkMarks}
            />
          }
          name={t.saved}
        />
        <PaymentMethod
          value="wallet"
          kind={t.wallet as PaymentMethodKind}
          mark={wallets[t.wallet]}
        />
        <PaymentMethod value="cash" kind="cash" name={t.cash} />
      </PaymentMethodList>
    </Scene>
  );
}
