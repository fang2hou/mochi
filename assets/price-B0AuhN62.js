var e={texts:{basic:`基本`,reduced:`優惠價`,reducedNote:`螢幕閱讀器會區分現價與原價，若法規要求特定用語可設定beforeLabel。`,from:`起始價格`,per:`單位價格`,perMonth:`每月`,perWeight:`每100公克`,coffee:`咖啡豆（250公克）`,sizes:`尺寸`,plan:`月繳與年繳`,period:`計費週期`,monthly:`月繳`,yearly:`年繳`,currency:`TWD`,low:1280,high:1680,bag:450,weight:180,seat:360,seatYearly:300},code:{basic:`import { Price } from "./ui/price";

export function Basic() {
  return <Price amount={1280} currency="TWD" />;
}`,reduced:`import { Price } from "./ui/price";

export function Reduced() {
  return <Price amount={1280} before={1680} currency="TWD" />;
}`,"starting-price":`import { Price } from "./ui/price";

export function StartingPrice() {
  return <Price from amount={1280} currency="TWD" />;
}`,"per-unit":`import { Price } from "./ui/price";

export function PerUnit() {
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>咖啡豆（250公克）</strong>
      <Price amount={450} currency="TWD" />
      <Price size="small" amount={180} per="每100公克" currency="TWD" />
    </div>
  );
}`,sizes:`import { Price } from "./ui/price";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Price size="small" amount={1280} before={1680} currency="TWD" />
      <Price size="regular" amount={1280} before={1680} currency="TWD" />
      <Price size="large" amount={1280} before={1680} currency="TWD" />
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
        label="計費週期"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "月繳" },
          { value: "year", label: "年繳" },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? 300 : 360}
        before={isYearly ? 360 : undefined}
        variants={[{ amount: 360 }, { amount: 300, before: 360 }]}
        per="每月"
        currency="TWD"
      />
    </div>
  );
}`}};export{e as default};