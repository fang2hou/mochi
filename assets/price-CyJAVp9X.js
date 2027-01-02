import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{S as t,Vo as n,Xi as r,Zi as i,b as a,du as o,qd as s,x as c}from"./index-eVpQbN2Q.js";import{t as l}from"./price-CJn9pdey.js";var u=e(s(),1),d=o(),f={title:{ja:`価格`,zh:`价格`,en:`Price`},group:`shopping`},p=i({ja:{basic:`基本`,reduced:`セール価格`,reducedNote:`スクリーンリーダーには両方の価格の区別が読み上げられ、法令で定められた表記が必要な場合はbeforeLabelで変更できます。`,from:`最低価格`,per:`単位あたりの価格`,perMonth:`1か月あたり`,perWeight:`100gあたり`,coffee:`コーヒー豆（250g）`,sizes:`サイズ`,plan:`月払いと年払い`,period:`支払い周期`,monthly:`月払い`,yearly:`年払い`,currency:`JPY`,low:6800,high:8500,bag:1450,weight:580,seat:1200,seatYearly:1e3},zh:{basic:`基本`,reduced:`折扣价`,reducedNote:`屏幕阅读器会区分现价与原价，若法规要求特定表述可设置beforeLabel。`,from:`起售价`,per:`单价`,perMonth:`每月`,perWeight:`每100克`,coffee:`咖啡豆（250克）`,sizes:`尺寸`,plan:`月付与年付`,period:`计费周期`,monthly:`月付`,yearly:`年付`,currency:`CNY`,low:299,high:399,bag:68,weight:27.2,seat:48,seatYearly:38},en:{basic:`Basic`,reduced:`Sale price`,reducedNote:`Screen readers announce which price is which, and beforeLabel sets custom wording when required by law.`,from:`Starting price`,per:`Per unit`,perMonth:`per month`,perWeight:`per oz`,coffee:`Coffee beans, 12 oz`,sizes:`Sizes`,plan:`Monthly or yearly`,period:`Billing`,monthly:`Monthly`,yearly:`Yearly`,currency:`USD`,low:68,high:85,bag:16.8,weight:1.4,seat:12,seatYearly:10}},`price.texts`);function m(){let e=r(p);return(0,d.jsx)(l,{amount:e.low,currency:e.currency})}function h(){let e=r(p);return(0,d.jsx)(l,{amount:e.low,before:e.high,currency:e.currency})}function g(){let e=r(p);return(0,d.jsx)(l,{from:!0,amount:e.low,currency:e.currency})}function _(){let e=r(p);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-1)`},children:[(0,d.jsx)(`strong`,{children:e.coffee}),(0,d.jsx)(l,{amount:e.bag,currency:e.currency}),(0,d.jsx)(l,{size:`small`,amount:e.weight,per:e.perWeight,currency:e.currency})]})}function v(){let e=r(p);return(0,d.jsxs)(t,{by:`size`,children:[(0,d.jsx)(l,{size:`small`,amount:e.low,before:e.high,currency:e.currency}),(0,d.jsx)(l,{size:`regular`,amount:e.low,before:e.high,currency:e.currency}),(0,d.jsx)(l,{size:`large`,amount:e.low,before:e.high,currency:e.currency})]})}function y(){let e=r(p),[t,i]=(0,u.useState)(`year`),a=t===`year`;return(0,d.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,gap:`var(--space-6)`},children:[(0,d.jsx)(n,{label:e.period,value:t,onValueChange:i,options:[{value:`month`,label:e.monthly},{value:`year`,label:e.yearly}]}),(0,d.jsx)(l,{size:`large`,amount:a?e.seatYearly:e.seat,before:a?e.seat:void 0,variants:[{amount:e.seat},{amount:e.seatYearly,before:e.seat}],per:e.perMonth,currency:e.currency})]})}function b(){let e=r(p);return(0,d.jsxs)(c,{children:[(0,d.jsx)(a,{id:`basic`,code:{ja:`import { Price } from "./ui/price";

export function Basic() {
  return <Price amount={6800} currency="JPY" />;
}`,zh:`import { Price } from "./ui/price";

export function Basic() {
  return <Price amount={299} currency="CNY" />;
}`,en:`import { Price } from "./ui/price";

export function Basic() {
  return <Price amount={68} currency="USD" />;
}`,key:`price.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,d.jsx)(a,{id:`reduced`,code:{ja:`import { Price } from "./ui/price";

export function Reduced() {
  return <Price amount={6800} before={8500} currency="JPY" />;
}`,zh:`import { Price } from "./ui/price";

export function Reduced() {
  return <Price amount={299} before={399} currency="CNY" />;
}`,en:`import { Price } from "./ui/price";

export function Reduced() {
  return <Price amount={68} before={85} currency="USD" />;
}`,key:`price.code.reduced`},needs:{parts:[],packages:[]},title:e.reduced,note:e.reducedNote,of:h}),(0,d.jsx)(a,{id:`starting-price`,code:{ja:`import { Price } from "./ui/price";

export function StartingPrice() {
  return <Price from amount={6800} currency="JPY" />;
}`,zh:`import { Price } from "./ui/price";

export function StartingPrice() {
  return <Price from amount={299} currency="CNY" />;
}`,en:`import { Price } from "./ui/price";

export function StartingPrice() {
  return <Price from amount={68} currency="USD" />;
}`,key:`price.code.starting-price`},needs:{parts:[],packages:[]},title:e.from,of:g}),(0,d.jsx)(a,{id:`per-unit`,code:{ja:`import { Price } from "./ui/price";

export function PerUnit() {
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>コーヒー豆（250g）</strong>
      <Price amount={1450} currency="JPY" />
      <Price size="small" amount={580} per="100gあたり" currency="JPY" />
    </div>
  );
}`,zh:`import { Price } from "./ui/price";

export function PerUnit() {
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>咖啡豆（250克）</strong>
      <Price amount={68} currency="CNY" />
      <Price size="small" amount={27.2} per="每100克" currency="CNY" />
    </div>
  );
}`,en:`import { Price } from "./ui/price";

export function PerUnit() {
  return (
    <div style={{ display: "grid", gap: "var(--space-1)" }}>
      <strong>Coffee beans, 12 oz</strong>
      <Price amount={16.8} currency="USD" />
      <Price size="small" amount={1.4} per="per oz" currency="USD" />
    </div>
  );
}`,key:`price.code.per-unit`},needs:{parts:[],packages:[]},title:e.per,of:_}),(0,d.jsx)(a,{id:`sizes`,code:{ja:`import { Price } from "./ui/price";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Price size="small" amount={6800} before={8500} currency="JPY" />
      <Price size="regular" amount={6800} before={8500} currency="JPY" />
      <Price size="large" amount={6800} before={8500} currency="JPY" />
    </div>
  );
}`,zh:`import { Price } from "./ui/price";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Price size="small" amount={299} before={399} currency="CNY" />
      <Price size="regular" amount={299} before={399} currency="CNY" />
      <Price size="large" amount={299} before={399} currency="CNY" />
    </div>
  );
}`,en:`import { Price } from "./ui/price";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Price size="small" amount={68} before={85} currency="USD" />
      <Price size="regular" amount={68} before={85} currency="USD" />
      <Price size="large" amount={68} before={85} currency="USD" />
    </div>
  );
}`,key:`price.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:v}),(0,d.jsx)(a,{id:`plan`,code:{ja:`import { useState } from "react";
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
        label="支払い周期"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "月払い" },
          { value: "year", label: "年払い" },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? 1000 : 1200}
        before={isYearly ? 1200 : undefined}
        variants={[{ amount: 1200 }, { amount: 1000, before: 1200 }]}
        per="1か月あたり"
        currency="JPY"
      />
    </div>
  );
}`,zh:`import { useState } from "react";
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
        label="计费周期"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "月付" },
          { value: "year", label: "年付" },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? 38 : 48}
        before={isYearly ? 48 : undefined}
        variants={[{ amount: 48 }, { amount: 38, before: 48 }]}
        per="每月"
        currency="CNY"
      />
    </div>
  );
}`,en:`import { useState } from "react";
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
        label="Billing"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "Monthly" },
          { value: "year", label: "Yearly" },
        ]}
      />
      <Price
        size="large"
        amount={isYearly ? 10 : 12}
        before={isYearly ? 12 : undefined}
        variants={[{ amount: 12 }, { amount: 10, before: 12 }]}
        per="per month"
        currency="USD"
      />
    </div>
  );
}`,key:`price.code.plan`},needs:{parts:[`segmented-control`],packages:[]},title:e.plan,of:y})]})}export{b as default,f as meta,p as texts};