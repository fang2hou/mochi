var e={texts:{basic:`Simple`,reduced:`Prix réduit`,reducedNote:`Les lecteurs d’écran distinguent les deux prix, et beforeLabel permet d’adapter l’intitulé lorsque la loi l’exige.`,from:`Prix de départ`,per:`Prix à l’unité`,perMonth:`par mois`,perWeight:`les 100 g`,coffee:`Café en grains, 250 g`,sizes:`Tailles`,plan:`Mensuel ou annuel`,period:`Facturation`,monthly:`Mensuel`,yearly:`Annuel`,currency:`EUR`,low:68,high:85,bag:11.5,weight:4.6,seat:12,seatYearly:10},code:{basic:`import { Price } from "./ui/price";

export function Basic() {
  return <Price amount={68} currency="EUR" />;
}`,reduced:`import { Price } from "./ui/price";

export function Reduced() {
  return <Price amount={68} before={85} currency="EUR" />;
}`,"starting-price":`import { Price } from "./ui/price";

export function StartingPrice() {
  return <Price from amount={68} currency="EUR" />;
}`,"per-unit":`import { Price } from "./ui/price";

export function PerUnit() {
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>Café en grains, 250 g</strong>
      <Price amount={11.5} currency="EUR" />
      <Price size="small" amount={4.6} per="les 100 g" currency="EUR" />
    </div>
  );
}`,sizes:`import { Price } from "./ui/price";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Price size="small" amount={68} before={85} currency="EUR" />
      <Price size="regular" amount={68} before={85} currency="EUR" />
      <Price size="large" amount={68} before={85} currency="EUR" />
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
        label="Facturation"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "Mensuel" },
          { value: "year", label: "Annuel" },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? 10 : 12}
        before={isYearly ? 12 : undefined}
        variants={[{ amount: 12 }, { amount: 10, before: 12 }]}
        per="par mois"
        currency="EUR"
      />
    </div>
  );
}`}};export{e as default};