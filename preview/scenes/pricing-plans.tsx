import { formatMoney } from "../../registry/ui/money-format";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { TextMorph } from "../../registry/ui/text-morph";
import { useUiLocale } from "../../registry/ui/ui-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./pricing-plans.css";

export const texts = defineTexts({
  ja: {
    paid: "支払い周期",
    monthly: "月払い",
    yearly: "年払い",
    each: "1人あたり月額",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    paid: "计费周期",
    monthly: "按月",
    yearly: "按年",
    each: "每人每月",
    currency: "CNY",
    rate: 5,
  },
  en: {
    paid: "Billing period",
    monthly: "Monthly",
    yearly: "Yearly",
    each: "per person a month",
    currency: "USD",
    rate: 1,
  },
});

export default function PricingPlansScene() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const beat = useBeats(1300);
  const isYearly = beat === 1;
  return (
    <Scene name="pricing-plans" beat={beat} ground="desk">
      <div className="pv-tariff">
        <SegmentedControl
          label={t.paid}
          options={[
            { value: "monthly", label: t.monthly },
            { value: "yearly", label: t.yearly },
          ]}
          value={isYearly ? "yearly" : "monthly"}
          onValueChange={() => undefined}
        />
        <p className="pv-tariff__price">
          <TextMorph
            text={formatMoney((isYearly ? 10 : 12) * t.rate, {
              currency: t.currency,
              locale,
              short: true,
            })}
          />
          <span>{t.each}</span>
        </p>
      </div>
    </Scene>
  );
}
