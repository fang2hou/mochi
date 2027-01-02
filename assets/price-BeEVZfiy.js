var e={texts:{basic:`기본`,reduced:`할인가`,reducedNote:`스크린 리더가 현재 가격과 이전 가격을 구분해 읽어 주며 법적 표기 문구가 필요할 때는 beforeLabel을 설정합니다.`,from:`시작 가격`,per:`단위당 가격`,perMonth:`1개월당`,perWeight:`100g당`,coffee:`원두 250g`,sizes:`크기`,plan:`월간 및 연간 결제`,period:`결제 주기`,monthly:`월간`,yearly:`연간`,currency:`KRW`,low:68e3,high:85e3,bag:15e3,weight:6e3,seat:12e3,seatYearly:1e4},code:{basic:`import { Price } from "./ui/price";

export function Basic() {
  return <Price amount={68000} currency="KRW" />;
}`,reduced:`import { Price } from "./ui/price";

export function Reduced() {
  return <Price amount={68000} before={85000} currency="KRW" />;
}`,"starting-price":`import { Price } from "./ui/price";

export function StartingPrice() {
  return <Price from amount={68000} currency="KRW" />;
}`,"per-unit":`import { Price } from "./ui/price";

export function PerUnit() {
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>원두 250g</strong>
      <Price amount={15000} currency="KRW" />
      <Price size="small" amount={6000} per="100g당" currency="KRW" />
    </div>
  );
}`,sizes:`import { Price } from "./ui/price";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Price size="small" amount={68000} before={85000} currency="KRW" />
      <Price size="regular" amount={68000} before={85000} currency="KRW" />
      <Price size="large" amount={68000} before={85000} currency="KRW" />
    </div>
  );
}`,plan:`import { useState } from "react";
import { Price } from "./ui/price";
import { SegmentedControl } from "./ui/segmented-control";

export function Plan() {
  const [period, setPeriod] = useState("year");
  const isYearly = period === "year";
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-6)" }}
    >
      <SegmentedControl
        label="결제 주기"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "월간" },
          { value: "year", label: "연간" },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? 10000 : 12000}
        before={isYearly ? 12000 : undefined}
        variants={[{ amount: 12000 }, { amount: 10000, before: 12000 }]}
        per="1개월당"
        currency="KRW"
      />
    </div>
  );
}`}};export{e as default};