import { useState } from "react";
import { Price } from "../../registry/ui/price";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "価格", zh: "价格", en: "Price" },
  group: "shopping",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    reduced: "セール価格",
    reducedNote:
      "スクリーンリーダーには両方の価格の区別が読み上げられ、法令で定められた表記が必要な場合はbeforeLabelで変更できます。",
    from: "最低価格",
    per: "単位あたりの価格",
    perMonth: "1か月あたり",
    perWeight: "100gあたり",
    coffee: "コーヒー豆（250g）",
    sizes: "サイズ",
    plan: "月払いと年払い",
    period: "支払い周期",
    monthly: "月払い",
    yearly: "年払い",
    currency: "JPY",
    low: 6800,
    high: 8500,
    bag: 1450,
    weight: 580,
    seat: 1200,
    seatYearly: 1000,
  },
  zh: {
    basic: "基本",
    reduced: "折扣价",
    reducedNote:
      "屏幕阅读器会区分现价与原价，若法规要求特定表述可设置beforeLabel。",
    from: "起售价",
    per: "单价",
    perMonth: "每月",
    perWeight: "每100克",
    coffee: "咖啡豆（250克）",
    sizes: "尺寸",
    plan: "月付与年付",
    period: "计费周期",
    monthly: "月付",
    yearly: "年付",
    currency: "CNY",
    low: 299,
    high: 399,
    bag: 68,
    weight: 27.2,
    seat: 48,
    seatYearly: 38,
  },
  en: {
    basic: "Basic",
    reduced: "Sale price",
    reducedNote:
      "Screen readers announce which price is which, and beforeLabel sets custom wording when required by law.",
    from: "Starting price",
    per: "Per unit",
    perMonth: "per month",
    perWeight: "per oz",
    coffee: "Coffee beans, 12 oz",
    sizes: "Sizes",
    plan: "Monthly or yearly",
    period: "Billing",
    monthly: "Monthly",
    yearly: "Yearly",
    currency: "USD",
    low: 68,
    high: 85,
    bag: 16.8,
    weight: 1.4,
    seat: 12,
    seatYearly: 10,
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Price amount={t.low} currency={t.currency} />;
}

function Reduced() {
  const t = useTexts(texts);
  return <Price amount={t.low} before={t.high} currency={t.currency} />;
}

function StartingPrice() {
  const t = useTexts(texts);
  return <Price from amount={t.low} currency={t.currency} />;
}

function PerUnit() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>{t.coffee}</strong>
      <Price amount={t.bag} currency={t.currency} />
      <Price
        size="small"
        amount={t.weight}
        per={t.perWeight}
        currency={t.currency}
      />
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Price
        size="small"
        amount={t.low}
        before={t.high}
        currency={t.currency}
      />
      <Price
        size="regular"
        amount={t.low}
        before={t.high}
        currency={t.currency}
      />
      <Price
        size="large"
        amount={t.low}
        before={t.high}
        currency={t.currency}
      />
    </Variants>
  );
}

function Plan() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("year");
  const isYearly = period === "year";
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-6)" }}
    >
      <SegmentedControl
        label={t.period}
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: t.monthly },
          { value: "year", label: t.yearly },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? t.seatYearly : t.seat}
        before={isYearly ? t.seat : undefined}
        variants={[
          { amount: t.seat },
          { amount: t.seatYearly, before: t.seat },
        ]}
        per={t.perMonth}
        currency={t.currency}
      />
    </div>
  );
}

export default function PriceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.reduced} note={t.reducedNote} of={Reduced} />
      <Example title={t.from} of={StartingPrice} />
      <Example title={t.per} of={PerUnit} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.plan} of={Plan} />
    </Examples>
  );
}
