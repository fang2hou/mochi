import { Icon } from "../../registry/ui/icon";
import { OrderSaving, OrderSavings } from "../../registry/ui/order-savings";
import { GiftCardIcon, MemberCardIcon } from "../../registry/ui/payment-icons";
import { takeOff } from "../../registry/ui/order-sums";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./order-savings.css";

export const texts = defineTexts({
  ja: {
    points: "ヤオトモポイント",
    gift: "ギフトカード",
    currency: "JPY",
    total: 4800,
    byPoints: 1240,
    byGift: 3000,
  },
  zh: {
    points: "民丰超市积分",
    gift: "礼品卡",
    currency: "CNY",
    total: 128,
    byPoints: 23,
    byGift: 60,
  },
  en: {
    points: "Mabry's Points",
    gift: "Gift card",
    currency: "USD",
    total: 64,
    byPoints: 12.4,
    byGift: 30,
  },
});

const nothing = () => undefined;

// The gift card joins in, and less is left to pay.
export default function OrderSavingsScene() {
  const t = useTexts(texts);
  const beat = useBeats(1800);
  const [points, gift] = takeOff(t.total, [
    t.byPoints,
    beat === 1 ? t.byGift : 0,
  ]);
  return (
    <Scene name="order-savings" beat={beat} ground="desk">
      <OrderSavings
        total={t.total}
        left={gift?.left ?? 0}
        currency={t.currency}
      >
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name={t.points}
          off={points?.off ?? 0}
          left={points?.left ?? 0}
          used
          onUsedChange={nothing}
        />
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name={t.gift}
          off={gift?.off ?? 0}
          left={gift?.left ?? 0}
          used={beat === 1}
          onUsedChange={nothing}
        />
      </OrderSavings>
    </Scene>
  );
}
