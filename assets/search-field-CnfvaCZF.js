import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,_a as i,b as a,qi as o,x as s,y as c}from"./index-CiOPeR9O.js";var l=e(n(),1),u=t(),d={title:{ja:`検索フィールド`,zh:`搜索框`,en:`Search field`},group:`fields`},f=r({ja:{basic:`基本`,withText:`入力済み`,sizes:`サイズ`,sizesNote:``,quarter:`四半期`,disabled:`無効`,scene:`メンバー検索`,sceneNote:`Esc キーを押すと入力内容がクリアされます。`,search:`メンバーを検索`,byName:`名前で検索`,none:`該当するメンバーはいません`,person1:`佐藤 美咲`,person2:`鈴木 健一`,person3:`高橋 由美`,person4:`田中 翔太`,person5:`伊藤 さくら`,person6:`渡辺 直樹`},zh:{basic:`基本用法`,withText:`已输入内容`,sizes:`尺寸`,sizesNote:`输入后显示清除按钮，位置已预留，出现时布局不会跳动。`,quarter:`季度`,disabled:`禁用`,scene:`搜索成员`,sceneNote:`按 Esc 清空输入内容。`,search:`搜索成员`,byName:`按姓名搜索`,none:`没有匹配的成员`,person1:`林晓雯`,person2:`陈宇`,person3:`赵一帆`,person4:`王思远`,person5:`周可欣`,person6:`吴磊`},en:{basic:`Basic`,withText:`With value`,sizes:`Sizes`,sizesNote:``,quarter:`quarter`,disabled:`Disabled`,scene:`Filtering a list`,sceneNote:`Press Esc to clear the search text.`,search:`Search members`,byName:`Search by name`,none:`No matching members`,person1:`Maya Reed`,person2:`Owen Clarke`,person3:`Ines Duarte`,person4:`Theo Lang`,person5:`Ruth Okoye`,person6:`Sam Weber`}},`search-field.texts`);function p(){return(0,u.jsx)(i,{style:{width:260}})}function m(){let e=o(f);return(0,u.jsx)(i,{style:{width:260},defaultValue:e.quarter})}function h(){return(0,u.jsx)(i,{style:{width:260},disabled:!0})}function g(){return(0,u.jsxs)(s,{by:`size`,wide:!0,children:[(0,u.jsx)(i,{size:`large`}),(0,u.jsx)(i,{size:`regular`}),(0,u.jsx)(i,{size:`small`}),(0,u.jsx)(i,{size:`compact`})]})}function _(){let e=o(f),t=[e.person1,e.person2,e.person3,e.person4,e.person5,e.person6],[n,r]=(0,l.useState)(``),a=t.filter(e=>e.includes(n.trim()));return(0,u.jsxs)(`div`,{style:{width:360},children:[(0,u.jsx)(i,{label:e.search,placeholder:e.byName,value:n,onValueChange:r}),(0,u.jsxs)(`ul`,{style:{height:200,margin:`var(--space-4) 0 0`,padding:`0 var(--space-6)`,lineHeight:`var(--leading-page)`,listStyle:`none`},children:[a.map(e=>(0,u.jsx)(`li`,{children:e},e)),a.length===0&&(0,u.jsx)(`li`,{children:e.none})]})]})}function v(){let e=o(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(c,{id:`basic`,code:{ja:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,zh:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,en:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,key:`search-field.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.sizesNote,of:p}),(0,u.jsx)(c,{id:`with-text`,code:{ja:`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="四半期" />;
}`,zh:`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="季度" />;
}`,en:`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="quarter" />;
}`,key:`search-field.code.with-text`},needs:{parts:[],packages:[]},title:e.withText,of:m}),(0,u.jsx)(c,{id:`disabled`,code:{ja:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`,zh:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`,en:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`,key:`search-field.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:h}),(0,u.jsx)(c,{id:`sizes`,code:{ja:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`,zh:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`,en:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`,key:`search-field.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:g}),(0,u.jsx)(c,{id:`finding-a-person`,code:{ja:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
  const people = [
    "佐藤 美咲",
    "鈴木 健一",
    "高橋 由美",
    "田中 翔太",
    "伊藤 さくら",
    "渡辺 直樹",
  ];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="メンバーを検索"
        placeholder="名前で検索"
        value={query}
        onValueChange={setQuery}
      />
      <ul
        style={{
          height: 200,
          margin: "var(--space-4) 0 0",
          padding: "0 var(--space-6)",
          lineHeight: "var(--leading-page)",
          listStyle: "none",
        }}
      >
        {found.map((name) => (
          <li key={name}>{name}</li>
        ))}
        {found.length === 0 && <li>該当するメンバーはいません</li>}
      </ul>
    </div>
  );
}`,zh:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
  const people = ["林晓雯", "陈宇", "赵一帆", "王思远", "周可欣", "吴磊"];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="搜索成员"
        placeholder="按姓名搜索"
        value={query}
        onValueChange={setQuery}
      />
      <ul
        style={{
          height: 200,
          margin: "var(--space-4) 0 0",
          padding: "0 var(--space-6)",
          lineHeight: "var(--leading-page)",
          listStyle: "none",
        }}
      >
        {found.map((name) => (
          <li key={name}>{name}</li>
        ))}
        {found.length === 0 && <li>没有匹配的成员</li>}
      </ul>
    </div>
  );
}`,en:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
  const people = [
    "Maya Reed",
    "Owen Clarke",
    "Ines Duarte",
    "Theo Lang",
    "Ruth Okoye",
    "Sam Weber",
  ];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="Search members"
        placeholder="Search by name"
        value={query}
        onValueChange={setQuery}
      />
      <ul
        style={{
          height: 200,
          margin: "var(--space-4) 0 0",
          padding: "0 var(--space-6)",
          lineHeight: "var(--leading-page)",
          listStyle: "none",
        }}
      >
        {found.map((name) => (
          <li key={name}>{name}</li>
        ))}
        {found.length === 0 && <li>No matching members</li>}
      </ul>
    </div>
  );
}`,key:`search-field.code.finding-a-person`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:_})]})}export{v as default,d as meta,f as texts};