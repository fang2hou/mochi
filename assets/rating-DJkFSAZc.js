import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Kd as t,S as n,Xi as r,Yi as i,b as a,uu as o,x as s}from"./index-BuHgqjt0.js";import{t as c}from"./rating-DiW_FNyJ.js";var l=e(t(),1),u=o(),d={title:{ja:`評価`,zh:`评分`,en:`Rating`},group:`shopping`},f=r({ja:{read:`平均評価`,readNote:`星は0.5単位で丸められ、countを渡すと正確な平均値も横に表示されます。`,single:`個別のレビュー`,give:`評価の入力`,howWas:`このシャツはいかがでしたか？`,sizes:`サイズ`,none:`評価なし`,disabled:`無効状態`,shirt:`リネンシャツ`},zh:{read:`平均评分`,readNote:`星级按半星取整，传入count时会在旁边显示精确平均分。`,single:`单条评价`,give:`给出评分`,howWas:`这件衬衫怎么样？`,sizes:`尺寸`,none:`暂无评分`,disabled:`禁用`,shirt:`亚麻衬衫`},en:{read:`Average`,readNote:`Stars round to the nearest half, and passing count shows the exact average beside them.`,single:`Single review`,give:`Give a rating`,howWas:`How do you like the shirt?`,sizes:`Sizes`,none:`No ratings yet`,disabled:`Disabled`,shirt:`Linen shirt`}},`rating.texts`);function p(){return(0,u.jsx)(c,{value:4.3,count:128})}function m(){return(0,u.jsx)(c,{value:4})}function h(){let e=i(f),[t,n]=(0,l.useState)(null);return(0,u.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-3)`},children:[(0,u.jsx)(`strong`,{children:e.howWas}),(0,u.jsx)(c,{label:e.howWas,value:t,onValueChange:n})]})}function g(){return(0,u.jsxs)(n,{by:`size`,children:[(0,u.jsx)(c,{size:`small`,value:3.5,count:42}),(0,u.jsx)(c,{size:`regular`,value:3.5,count:42}),(0,u.jsx)(c,{size:`large`,value:3.5,count:42})]})}function _(){return(0,u.jsx)(c,{value:null,count:0})}function v(){let e=i(f);return(0,u.jsx)(c,{disabled:!0,label:e.shirt,value:4,onValueChange:()=>void 0})}function y(){let e=i(f);return(0,u.jsxs)(s,{children:[(0,u.jsx)(a,{id:`average`,code:{ja:`import { Rating } from "./ui/rating";

export function Average() {
  return <Rating value={4.3} count={128} />;
}`,zh:`import { Rating } from "./ui/rating";

export function Average() {
  return <Rating value={4.3} count={128} />;
}`,en:`import { Rating } from "./ui/rating";

export function Average() {
  return <Rating value={4.3} count={128} />;
}`,key:`rating.code.average`},needs:{parts:[],packages:[]},title:e.read,note:e.readNote,of:p}),(0,u.jsx)(a,{id:`one-review`,code:{ja:`import { Rating } from "./ui/rating";

export function OneReview() {
  return <Rating value={4} />;
}`,zh:`import { Rating } from "./ui/rating";

export function OneReview() {
  return <Rating value={4} />;
}`,en:`import { Rating } from "./ui/rating";

export function OneReview() {
  return <Rating value={4} />;
}`,key:`rating.code.one-review`},needs:{parts:[],packages:[]},title:e.single,of:m}),(0,u.jsx)(a,{id:`give`,code:{ja:`import { useState } from "react";
import { Rating } from "./ui/rating";

export function Give() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)" }}
    >
      <strong>このシャツはいかがでしたか？</strong>
      <Rating
        label="このシャツはいかがでしたか？"
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Rating } from "./ui/rating";

export function Give() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)" }}
    >
      <strong>这件衬衫怎么样？</strong>
      <Rating label="这件衬衫怎么样？" value={value} onValueChange={setValue} />
    </div>
  );
}`,en:`import { useState } from "react";
import { Rating } from "./ui/rating";

export function Give() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)" }}
    >
      <strong>How do you like the shirt?</strong>
      <Rating
        label="How do you like the shirt?"
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
}`,key:`rating.code.give`},needs:{parts:[],packages:[]},title:e.give,of:h}),(0,u.jsx)(a,{id:`sizes`,code:{ja:`import { Rating } from "./ui/rating";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Rating size="small" value={3.5} count={42} />
      <Rating size="regular" value={3.5} count={42} />
      <Rating size="large" value={3.5} count={42} />
    </div>
  );
}`,zh:`import { Rating } from "./ui/rating";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Rating size="small" value={3.5} count={42} />
      <Rating size="regular" value={3.5} count={42} />
      <Rating size="large" value={3.5} count={42} />
    </div>
  );
}`,en:`import { Rating } from "./ui/rating";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Rating size="small" value={3.5} count={42} />
      <Rating size="regular" value={3.5} count={42} />
      <Rating size="large" value={3.5} count={42} />
    </div>
  );
}`,key:`rating.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:g}),(0,u.jsx)(a,{id:`no-ratings`,code:{ja:`import { Rating } from "./ui/rating";

export function NoRatings() {
  return <Rating value={null} count={0} />;
}`,zh:`import { Rating } from "./ui/rating";

export function NoRatings() {
  return <Rating value={null} count={0} />;
}`,en:`import { Rating } from "./ui/rating";

export function NoRatings() {
  return <Rating value={null} count={0} />;
}`,key:`rating.code.no-ratings`},needs:{parts:[],packages:[]},title:e.none,of:_}),(0,u.jsx)(a,{id:`disabled`,code:{ja:`import { Rating } from "./ui/rating";

export function Disabled() {
  return (
    <Rating
      disabled
      label="リネンシャツ"
      value={4}
      onValueChange={() => undefined}
    />
  );
}`,zh:`import { Rating } from "./ui/rating";

export function Disabled() {
  return (
    <Rating
      disabled
      label="亚麻衬衫"
      value={4}
      onValueChange={() => undefined}
    />
  );
}`,en:`import { Rating } from "./ui/rating";

export function Disabled() {
  return (
    <Rating
      disabled
      label="Linen shirt"
      value={4}
      onValueChange={() => undefined}
    />
  );
}`,key:`rating.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:v})]})}export{y as default,d as meta,f as texts};