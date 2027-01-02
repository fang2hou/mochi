import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Xi as t,Zi as n,b as r,du as i,qd as a,tu as o,x as s}from"./index-GCj3aPmc.js";import{t as c}from"./agent-field-OfkeAskm.js";import{n as l,t as u}from"./review-strip-DkugZfRg.js";var d=e(a(),1),f=i(),p={title:{ja:`確認バー`,zh:`核对条`,en:`Review strip`},group:`evidence`},m=n({ja:{fields:`要確認項目のチェック`,fieldsNote:`useReview で確認状態と現在位置を管理します。確定するたびに次の未確認項目へフォーカスが移ります。`,groups:`長いフォームのグループ分け`,groupsNote:`同じ group を持つ項目がひとまとまりで並びます。`,done:`確認完了`,checkNext:`次を確認`,name:`会社名`,nameValue:`株式会社青葉紙業`,street:`番地・建物名`,streetValue:`錦2-14-8 錦ビル5F`,streetBefore:`栄3-8-12 栄南ビル3F`,streetAsks:`6月に移転しています。マスタは旧住所のままです。`,city:`市区町村`,cityValue:`名古屋市中区`,phone:`電話番号`,phoneValue:`052-010-4178`,phoneOther:`052-010-4173`,phoneAsks:`契約書の表とフッターで末尾の数字が異なります。どちらが正しいですか？`,terms:`支払サイト`,termsValue:`月末締め翌月末払い`,termsOther:`月末締め翌々月15日払い`,termsAsks:`契約書は翌月末払いですが、直近のメールでは翌々月15日払いと案内されています。`},zh:{fields:`逐项核对待办字段`,fieldsNote:`useReview 管理已核对状态和当前项，每确认一项焦点自动跳到下一项。`,groups:`长表单分组展示`,groupsNote:`group 相同的项会归为一组。`,done:`已全部核对`,checkNext:`核对下一项`,name:`企业名称`,nameValue:`青禾纸业有限公司`,street:`详细地址`,streetValue:`南湖区凌公塘路 215 号`,streetBefore:`秀洲区洪兴路 88 号`,streetAsks:`对方今年 6 月搬迁了，系统里还是旧地址。`,city:`城市`,cityValue:`嘉兴市`,phone:`电话`,phoneValue:`0573-85550178`,phoneOther:`0573-85550173`,phoneAsks:`供货协议表格与页脚的最后一位数字不一致，哪一个是正确的？`,terms:`付款账期`,termsValue:`30 天`,termsOther:`45 天`,termsAsks:`合同写的是 30 天，对方最近一封邮件同意给 45 天。`},en:{fields:`Step through open fields`,fieldsNote:`useReview tracks what is checked and moves focus to the next open field after each check.`,groups:`Group a long form`,groupsNote:`Items with the same group value stay together.`,done:`All checked`,checkNext:`Check next`,name:`Company`,nameValue:`Alder Paper Co.`,street:`Street`,streetValue:`2150 Mill Street`,streetBefore:`88 Harbor Road`,streetAsks:`They moved in June, and our record still shows the old address.`,city:`City`,cityValue:`Salem`,phone:`Phone`,phoneValue:`(503) 555-0178`,phoneOther:`(503) 555-0173`,phoneAsks:`The last digit differs between the table and the footer of the agreement. Which one is right?`,terms:`Payment terms`,termsValue:`Net 30`,termsOther:`Net 45`,termsAsks:`The signed agreement says Net 30, while their latest email offers Net 45.`}},`review-strip.texts`),h=[{id:`name`,asks:!1},{id:`street`,asks:!0},{id:`city`,asks:!1},{id:`phone`,asks:!0},{id:`terms`,asks:!0}];function g(){let e=t(m),{checks:n,current:r,takesFocus:i,check:a,reopen:o,goTo:s}=l({items:h}),d=e=>({checked:n[e]!==void 0,correction:n[e]?.correction,open:r===e,takesFocus:i,onOpenChange:t=>s(t?e:void 0),onCheck:t=>a(e,t),onReopen:()=>o(e)});return(0,f.jsxs)(`div`,{style:{width:460},children:[(0,f.jsx)(u,{items:h,checks:n,current:r,onCurrentChange:s}),(0,f.jsx)(c,{label:e.name,value:e.nameValue,...d(`name`)}),(0,f.jsx)(c,{label:e.street,value:e.streetValue,before:e.streetBefore,asks:e.streetAsks,...d(`street`)}),(0,f.jsx)(c,{label:e.city,value:e.cityValue,...d(`city`)}),(0,f.jsx)(c,{label:e.phone,value:e.phoneValue,asks:e.phoneAsks,readings:[{value:e.phoneValue},{value:e.phoneOther}],...d(`phone`)}),(0,f.jsx)(c,{label:e.terms,value:e.termsValue,asks:e.termsAsks,readings:[{value:e.termsValue},{value:e.termsOther}],...d(`terms`)})]})}var _=Array.from({length:36},(e,t)=>({id:`field-${t}`,asks:[9,14,16,26,30].includes(t),group:`section-${Math.floor(t/6)}`}));function v(){let e=t(m),{checks:n,current:r,check:i,goTo:a,open:s}=l({items:_});return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:560},children:[(0,f.jsx)(u,{items:_,checks:n,current:r,onCurrentChange:a}),(0,f.jsx)(o,{tone:`quiet`,disabled:s===0,onClick:()=>r!==void 0&&i(r),style:{justifySelf:`center`},children:e.checkNext})]})}function y(){let[e]=(0,d.useState)({street:{},phone:{},terms:{}});return(0,f.jsx)(u,{items:h,checks:e,style:{width:360}})}function b(){let e=t(m);return(0,f.jsxs)(s,{children:[(0,f.jsx)(r,{id:`open-fields`,code:{ja:`import { AgentField } from "./ui/agent-field";
import { ReviewStrip, useReview } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function OpenFields() {
  const { checks, current, takesFocus, check, reopen, goTo } = useReview({
    items: supplier,
  });
  const fieldOf = (id: string) => ({
    checked: checks[id] !== undefined,
    correction: checks[id]?.correction,
    open: current === id,
    takesFocus,
    onOpenChange: (open: boolean) => goTo(open ? id : undefined),
    onCheck: (correction?: string) => check(id, correction),
    onReopen: () => reopen(id),
  });
  return (
    <div style={{ width: 460 }}>
      <ReviewStrip
        items={supplier}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <AgentField
        label="会社名"
        value="株式会社青葉紙業"
        {...fieldOf("name")}
      />
      <AgentField
        label="番地・建物名"
        value="錦2-14-8 錦ビル5F"
        before="栄3-8-12 栄南ビル3F"
        asks="6月に移転しています。マスタは旧住所のままです。"
        {...fieldOf("street")}
      />
      <AgentField label="市区町村" value="名古屋市中区" {...fieldOf("city")} />
      <AgentField
        label="電話番号"
        value="052-010-4178"
        asks="契約書の表とフッターで末尾の数字が異なります。どちらが正しいですか？"
        readings={[{ value: "052-010-4178" }, { value: "052-010-4173" }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label="支払サイト"
        value="月末締め翌月末払い"
        asks="契約書は翌月末払いですが、直近のメールでは翌々月15日払いと案内されています。"
        readings={[
          { value: "月末締め翌月末払い" },
          { value: "月末締め翌々月15日払い" },
        ]}
        {...fieldOf("terms")}
      />
    </div>
  );
}`,zh:`import { AgentField } from "./ui/agent-field";
import { ReviewStrip, useReview } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function OpenFields() {
  const { checks, current, takesFocus, check, reopen, goTo } = useReview({
    items: supplier,
  });
  const fieldOf = (id: string) => ({
    checked: checks[id] !== undefined,
    correction: checks[id]?.correction,
    open: current === id,
    takesFocus,
    onOpenChange: (open: boolean) => goTo(open ? id : undefined),
    onCheck: (correction?: string) => check(id, correction),
    onReopen: () => reopen(id),
  });
  return (
    <div style={{ width: 460 }}>
      <ReviewStrip
        items={supplier}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <AgentField
        label="企业名称"
        value="青禾纸业有限公司"
        {...fieldOf("name")}
      />
      <AgentField
        label="详细地址"
        value="南湖区凌公塘路 215 号"
        before="秀洲区洪兴路 88 号"
        asks="对方今年 6 月搬迁了，系统里还是旧地址。"
        {...fieldOf("street")}
      />
      <AgentField label="城市" value="嘉兴市" {...fieldOf("city")} />
      <AgentField
        label="电话"
        value="0573-85550178"
        asks="供货协议表格与页脚的最后一位数字不一致，哪一个是正确的？"
        readings={[{ value: "0573-85550178" }, { value: "0573-85550173" }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label="付款账期"
        value="30 天"
        asks="合同写的是 30 天，对方最近一封邮件同意给 45 天。"
        readings={[{ value: "30 天" }, { value: "45 天" }]}
        {...fieldOf("terms")}
      />
    </div>
  );
}`,en:`import { AgentField } from "./ui/agent-field";
import { ReviewStrip, useReview } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function OpenFields() {
  const { checks, current, takesFocus, check, reopen, goTo } = useReview({
    items: supplier,
  });
  const fieldOf = (id: string) => ({
    checked: checks[id] !== undefined,
    correction: checks[id]?.correction,
    open: current === id,
    takesFocus,
    onOpenChange: (open: boolean) => goTo(open ? id : undefined),
    onCheck: (correction?: string) => check(id, correction),
    onReopen: () => reopen(id),
  });
  return (
    <div style={{ width: 460 }}>
      <ReviewStrip
        items={supplier}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <AgentField
        label="Company"
        value="Alder Paper Co."
        {...fieldOf("name")}
      />
      <AgentField
        label="Street"
        value="2150 Mill Street"
        before="88 Harbor Road"
        asks="They moved in June, and our record still shows the old address."
        {...fieldOf("street")}
      />
      <AgentField label="City" value="Salem" {...fieldOf("city")} />
      <AgentField
        label="Phone"
        value="(503) 555-0178"
        asks="The last digit differs between the table and the footer of the agreement. Which one is right?"
        readings={[{ value: "(503) 555-0178" }, { value: "(503) 555-0173" }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label="Payment terms"
        value="Net 30"
        asks="The signed agreement says Net 30, while their latest email offers Net 45."
        readings={[{ value: "Net 30" }, { value: "Net 45" }]}
        {...fieldOf("terms")}
      />
    </div>
  );
}`,key:`review-strip.code.open-fields`},needs:{parts:[`agent-field`],packages:[]},title:e.fields,note:e.fieldsNote,of:g}),(0,f.jsx)(r,{id:`in-groups`,code:{ja:`import { Button } from "./ui/button";
import { ReviewStrip, useReview } from "./ui/review-strip";

const longForm = Array.from({ length: 36 }, (_, index) => ({
  id: \`field-\${index}\`,
  asks: [9, 14, 16, 26, 30].includes(index),
  group: \`section-\${Math.floor(index / 6)}\`,
}));

export function InGroups() {
  const { checks, current, check, goTo, open } = useReview({ items: longForm });
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 560 }}>
      <ReviewStrip
        items={longForm}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <Button
        tone="quiet"
        disabled={open === 0}
        onClick={() => current !== undefined && check(current)}
        style={{ justifySelf: "center" }}
      >
        次を確認
      </Button>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { ReviewStrip, useReview } from "./ui/review-strip";

const longForm = Array.from({ length: 36 }, (_, index) => ({
  id: \`field-\${index}\`,
  asks: [9, 14, 16, 26, 30].includes(index),
  group: \`section-\${Math.floor(index / 6)}\`,
}));

export function InGroups() {
  const { checks, current, check, goTo, open } = useReview({ items: longForm });
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 560 }}>
      <ReviewStrip
        items={longForm}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <Button
        tone="quiet"
        disabled={open === 0}
        onClick={() => current !== undefined && check(current)}
        style={{ justifySelf: "center" }}
      >
        核对下一项
      </Button>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { ReviewStrip, useReview } from "./ui/review-strip";

const longForm = Array.from({ length: 36 }, (_, index) => ({
  id: \`field-\${index}\`,
  asks: [9, 14, 16, 26, 30].includes(index),
  group: \`section-\${Math.floor(index / 6)}\`,
}));

export function InGroups() {
  const { checks, current, check, goTo, open } = useReview({ items: longForm });
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 560 }}>
      <ReviewStrip
        items={longForm}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <Button
        tone="quiet"
        disabled={open === 0}
        onClick={() => current !== undefined && check(current)}
        style={{ justifySelf: "center" }}
      >
        Check next
      </Button>
    </div>
  );
}`,key:`review-strip.code.in-groups`},needs:{parts:[],packages:[]},title:e.groups,note:e.groupsNote,of:v}),(0,f.jsx)(r,{id:`done`,code:{ja:`import { useState } from "react";
import { type Checks, ReviewStrip } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function Done() {
  const [checks] = useState<Checks>({ street: {}, phone: {}, terms: {} });
  return (
    <ReviewStrip items={supplier} checks={checks} style={{ width: 360 }} />
  );
}`,zh:`import { useState } from "react";
import { type Checks, ReviewStrip } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function Done() {
  const [checks] = useState<Checks>({ street: {}, phone: {}, terms: {} });
  return (
    <ReviewStrip items={supplier} checks={checks} style={{ width: 360 }} />
  );
}`,en:`import { useState } from "react";
import { type Checks, ReviewStrip } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function Done() {
  const [checks] = useState<Checks>({ street: {}, phone: {}, terms: {} });
  return (
    <ReviewStrip items={supplier} checks={checks} style={{ width: 360 }} />
  );
}`,key:`review-strip.code.done`},needs:{parts:[],packages:[]},title:e.done,of:y})]})}export{b as default,p as meta,m as texts};