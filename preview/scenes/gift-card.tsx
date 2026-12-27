import { GiftCard } from "../../registry/ui/gift-card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./gift-card.css";

export const texts = defineTexts({
  ja: {
    shop: "風見鶏ブックス",
    message: "いつもありがとう！",
    giver: "美咲",
    currency: "JPY",
    amount: 5000,
    purchase: 1800,
  },
  zh: {
    shop: "蓝蕨书店",
    message: "感谢一直以来的关照",
    giver: "晓雯",
    currency: "CNY",
    amount: 200,
    purchase: 68,
  },
  en: {
    shop: "Blue Fern Books",
    message: "Thanks so much!",
    giver: "Maya",
    currency: "USD",
    amount: 50,
    purchase: 18.25,
  },
});

// A part of it is spent.
export default function GiftCardScene() {
  const t = useTexts(texts);
  const beat = useBeats(1900);
  return (
    <Scene name="gift-card" beat={beat} ground="sunken">
      <GiftCard
        look="ribbon"
        color="var(--color-danger)"
        name={t.shop}
        number="0000482610573926"
        amount={t.amount}
        balance={beat === 1 ? t.amount - t.purchase : t.amount}
        currency={t.currency}
        message={t.message}
        from={t.giver}
        tilt={false}
      />
    </Scene>
  );
}
