import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{S as t,Sn as n,Xi as r,Zi as i,b as a,bn as o,du as s,qd as c,x as l,xn as u}from"./index-eVpQbN2Q.js";import{t as d}from"./number-field-Di4MuarZ.js";var f=e(c(),1),p=s(),m={title:{ja:`数値フィールド`,zh:`数字输入框`,en:`Number field`},group:`fields`},h=i({ja:{basic:`基本`,basicNote:`上下キーで1ずつ、Shift + 上下キーで10ずつ増減します。`,unit:`単位付き`,limits:`範囲とステップ`,money:`金額`,moneyNote:`金額など桁の大きい値では、steppers={false} で増減ボタンを非表示にできます。`,percent:`パーセント表示`,sizes:`サイズ`,empty:`未入力`,disabled:`無効`,readOnly:`読み取り専用`,invalid:`エラー`,over:`定員の30名を超えています`,time:`時間`,minutes:`分`,people:`人数`,amount:`金額`,rate:`割合`,limit:`上限`,noLimit:`上限なし`,items:`件`,scene:`会議室の料金`,persons:`名`,upTo:`定員は30名です`,perPerson:`1名あたりの料金`,price:4800,yen:`円`,sum:`合計`,sign:`¥`},zh:{basic:`基本用法`,basicNote:`按上下方向键增减数值，按住 Shift 按 10 倍步长增减。`,unit:`带单位`,limits:`范围与步长`,money:`金额`,moneyNote:`输入金额等较大数值时，可以隐藏加减按钮。`,percent:`百分比`,sizes:`尺寸`,empty:`空值`,disabled:`禁用`,readOnly:`只读`,invalid:`校验未通过`,over:`超出 30 人上限`,time:`时长`,minutes:`分钟`,people:`人数`,amount:`金额`,rate:`百分比`,limit:`上限`,noLimit:`不限`,items:`件`,scene:`会议室费用`,persons:`人`,upTo:`最多可容纳 30 人`,perPerson:`每人费用`,price:4800,yen:`元`,sum:`合计`,sign:`¥`},en:{basic:`Basic`,basicNote:`Use the arrow keys to step by 1, or hold Shift to step by 10.`,unit:`With unit`,limits:`Min, max, and step`,money:`Currency`,moneyNote:`Hide the stepper buttons when users enter large numbers like prices.`,percent:`Percentage`,sizes:`Sizes`,empty:`Empty`,disabled:`Disabled`,readOnly:`Read-only`,invalid:`Invalid`,over:`Maximum capacity is 30 people`,time:`Duration`,minutes:`min`,people:`People`,amount:`Amount`,rate:`Percent`,limit:`Limit`,noLimit:`Unlimited`,items:`items`,scene:`Team offsite budget`,persons:`people`,upTo:`Up to 30 people`,perPerson:`Price per person`,price:4800,yen:`USD`,sum:`Total`,sign:`¥`}},`number-field.texts`);function g(){let e=r(h);return(0,p.jsx)(d,{label:e.people,defaultValue:1,style:{width:184}})}function _(){let e=r(h);return(0,p.jsx)(d,{label:e.time,defaultValue:30,unit:e.minutes,style:{width:184}})}function v(){let e=r(h);return(0,p.jsx)(d,{label:e.time,defaultValue:30,min:0,max:120,step:5,unit:e.minutes,style:{width:184}})}function y(){let e=r(h);return(0,p.jsx)(d,{label:e.amount,defaultValue:128e3,step:1e3,leading:e.sign,steppers:!1,style:{width:184}})}function b(){let e=r(h);return(0,p.jsx)(d,{label:e.rate,defaultValue:.35,min:0,max:1,step:.05,format:{style:`percent`},style:{width:184}})}function x(){let e=r(h);return(0,p.jsxs)(t,{by:`size`,wide:!0,children:[(0,p.jsx)(d,{size:`large`,label:e.time,defaultValue:30,unit:e.minutes}),(0,p.jsx)(d,{size:`regular`,label:e.time,defaultValue:30,unit:e.minutes}),(0,p.jsx)(d,{size:`small`,label:e.time,defaultValue:30,unit:e.minutes}),(0,p.jsx)(d,{size:`compact`,label:e.time,defaultValue:30,unit:e.minutes})]})}function S(){let e=r(h);return(0,p.jsx)(d,{label:e.limit,placeholder:e.noLimit,unit:e.items,style:{width:184}})}function C(){let e=r(h);return(0,p.jsx)(d,{disabled:!0,label:e.time,defaultValue:45,unit:e.minutes,style:{width:184}})}function w(){let e=r(h);return(0,p.jsx)(d,{readOnly:!0,label:e.time,defaultValue:45,unit:e.minutes,style:{width:184}})}function T(){let e=r(h);return(0,p.jsxs)(o,{invalid:!0,style:{width:240},children:[(0,p.jsx)(u,{children:e.people}),(0,p.jsx)(d,{defaultValue:42,unit:e.persons}),(0,p.jsx)(n,{error:e.over})]})}function E(){let e=r(h),[t,i]=(0,f.useState)(8),[a,s]=(0,f.useState)(e.price);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:320},children:[(0,p.jsxs)(o,{children:[(0,p.jsx)(u,{children:e.people}),(0,p.jsx)(d,{value:t,onValueChange:i,min:1,max:30,unit:e.persons}),(0,p.jsx)(n,{children:e.upTo})]}),(0,p.jsxs)(o,{children:[(0,p.jsx)(u,{children:e.perPerson}),(0,p.jsx)(d,{value:a,onValueChange:s,min:0,step:100,unit:e.yen})]}),(0,p.jsxs)(`p`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`space-between`,margin:0},children:[(0,p.jsx)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:e.sum}),(0,p.jsxs)(`strong`,{className:`ui-tabular`,style:{fontSize:`var(--text-subtitle)`},children:[((t??0)*(a??0)).toLocaleString(),` `,e.yen]})]})]})}function D(){let e=r(h);return(0,p.jsxs)(l,{children:[(0,p.jsx)(a,{id:`basic`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="人数" defaultValue={1} style={{ width: 184 }} />;
}`,zh:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="人数" defaultValue={1} style={{ width: 184 }} />;
}`,en:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="People" defaultValue={1} style={{ width: 184 }} />;
}`,key:`number-field.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(a,{id:`with-unit`,code:{ja:`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="時間"
      defaultValue={30}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="时长"
      defaultValue={30}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="Duration"
      defaultValue={30}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.with-unit`},needs:{parts:[],packages:[]},title:e.unit,of:_}),(0,p.jsx)(a,{id:`limits`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="時間"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="时长"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="Duration"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.limits`},needs:{parts:[],packages:[]},title:e.limits,of:v}),(0,p.jsx)(a,{id:`money`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="金額"
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="金额"
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="Amount"
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.money`},needs:{parts:[],packages:[]},title:e.money,note:e.moneyNote,of:y}),(0,p.jsx)(a,{id:`percent`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="割合"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="百分比"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="Percent"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.percent`},needs:{parts:[],packages:[]},title:e.percent,of:b}),(0,p.jsx)(a,{id:`sizes`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="時間" defaultValue={30} unit="分" />
      <NumberField size="regular" label="時間" defaultValue={30} unit="分" />
      <NumberField size="small" label="時間" defaultValue={30} unit="分" />
      <NumberField size="compact" label="時間" defaultValue={30} unit="分" />
    </div>
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="时长" defaultValue={30} unit="分钟" />
      <NumberField size="regular" label="时长" defaultValue={30} unit="分钟" />
      <NumberField size="small" label="时长" defaultValue={30} unit="分钟" />
      <NumberField size="compact" label="时长" defaultValue={30} unit="分钟" />
    </div>
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="Duration" defaultValue={30} unit="min" />
      <NumberField
        size="regular"
        label="Duration"
        defaultValue={30}
        unit="min"
      />
      <NumberField size="small" label="Duration" defaultValue={30} unit="min" />
      <NumberField
        size="compact"
        label="Duration"
        defaultValue={30}
        unit="min"
      />
    </div>
  );
}`,key:`number-field.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:x}),(0,p.jsx)(a,{id:`empty`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="上限"
      placeholder="上限なし"
      unit="件"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="上限"
      placeholder="不限"
      unit="件"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="Limit"
      placeholder="Unlimited"
      unit="items"
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.empty`},needs:{parts:[],packages:[]},title:e.empty,of:S}),(0,p.jsx)(a,{id:`disabled`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="時間"
      defaultValue={45}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="时长"
      defaultValue={45}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="Duration"
      defaultValue={45}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:C}),(0,p.jsx)(a,{id:`read-only`,code:{ja:`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="時間"
      defaultValue={45}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="时长"
      defaultValue={45}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="Duration"
      defaultValue={45}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,key:`number-field.code.read-only`},needs:{parts:[],packages:[]},title:e.readOnly,of:w}),(0,p.jsx)(a,{id:`invalid`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>人数</FieldLabel>
      <NumberField defaultValue={42} unit="名" />
      <FieldMessage error="定員の30名を超えています" />
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>人数</FieldLabel>
      <NumberField defaultValue={42} unit="人" />
      <FieldMessage error="超出 30 人上限" />
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>People</FieldLabel>
      <NumberField defaultValue={42} unit="people" />
      <FieldMessage error="Maximum capacity is 30 people" />
    </Field>
  );
}`,key:`number-field.code.invalid`},needs:{parts:[`field`],packages:[]},title:e.invalid,of:T}),(0,p.jsx)(a,{id:`room-cost`,code:{ja:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>人数</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="名"
        />
        <FieldMessage>定員は30名です</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>1名あたりの料金</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="円"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          合計
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} 円
        </strong>
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>人数</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="人"
        />
        <FieldMessage>最多可容纳 30 人</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>每人费用</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="元"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          合计
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} 元
        </strong>
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>People</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="people"
        />
        <FieldMessage>Up to 30 people</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>Price per person</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="USD"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          Total
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} USD
        </strong>
      </p>
    </div>
  );
}`,key:`number-field.code.room-cost`},needs:{parts:[`field`],packages:[]},title:e.scene,of:E})]})}export{D as default,m as meta,h as texts};