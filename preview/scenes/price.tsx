import { Price } from "../../registry/ui/price";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./price.css";

export const texts = defineTexts({
  ja: { currency: "JPY", now: 6800, before: 8500 },
  zh: { currency: "CNY", now: 299, before: 399 },
  en: { currency: "USD", now: 68, before: 85 },
});

export default function PriceScene() {
  const t = useTexts(texts);
  const beat = useBeats(700);
  const isReduced = beat === 0;
  return (
    <Scene name="price" beat={beat} ground="sunken">
      <Price
        size="large"
        amount={isReduced ? t.now : t.before}
        before={isReduced ? t.before : undefined}
        currency={t.currency}
      />
    </Scene>
  );
}
