import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,b as i,qi as a,x as o,y as s}from"./index-CvS4EB5i.js";import{t as c}from"./pagination--aBWCBBC.js";var l=e(n(),1),u=t(),d={title:{ja:`ページネーション`,zh:`分页`,en:`Pagination`},group:`navigation`},f=r({ja:{basic:`基本`,few:`ページ数が少ない場合`,sizes:`サイズ`,short:`短縮表示`,shortNote:`form="short" では現在のページと総ページ数のみを表示します。`,narrow:`幅が狭い場合`,narrowNote:`既定の form="auto" では、番号が収まらなくなると自動で短縮表示に切り替わります。`,links:`ページ番号のリンク化`,linksNote:`link を指定すると各ページ番号がリンクになり、固有の URL を持って新しいタブでも開けます。`,siblings:`前後のページ表示数`},zh:{basic:`基本用法`,few:`页数较少`,sizes:`尺寸`,short:`简洁模式`,shortNote:`设置 form="short" 时仅显示当前页码和总页数。`,narrow:`窄容器自适应`,narrowNote:`默认的 form="auto" 会在空间不足以放下页码时自动切换为简洁模式。`,links:`链接分页`,linksNote:`传入 link 可将页码渲染为链接，让页面拥有独立地址并支持在新标签页中打开。`,siblings:`增加相邻页码数量`},en:{basic:`Basic`,few:`Few pages`,sizes:`Sizes`,short:`Short form`,shortNote:`form="short" shows only the current page and total pages.`,narrow:`Narrow containers`,narrowNote:`With the default form="auto", page numbers switch to the short form as soon as they do not fit.`,links:`Pages as links`,linksNote:`link renders each page number as an anchor so each page has its own URL and opens in a new tab.`,siblings:`More sibling pages`}},`pagination.texts`);function p(){let[e,t]=(0,l.useState)(1);return(0,u.jsx)(c,{page:e,pageCount:24,onPageChange:t})}function m(){let[e,t]=(0,l.useState)(2);return(0,u.jsx)(c,{page:e,pageCount:5,onPageChange:t})}function h(){let[e,t]=(0,l.useState)(12);return(0,u.jsx)(c,{page:e,pageCount:40,siblings:2,onPageChange:t})}function g(){let[e,t]=(0,l.useState)(3);return(0,u.jsxs)(o,{by:`size`,children:[(0,u.jsx)(c,{size:`regular`,page:e,pageCount:5,onPageChange:t}),(0,u.jsx)(c,{size:`compact`,page:e,pageCount:5,onPageChange:t})]})}function _(){let[e,t]=(0,l.useState)(3);return(0,u.jsx)(c,{form:`short`,page:e,pageCount:20,onPageChange:t})}function v(){let[e,t]=(0,l.useState)(8);return(0,u.jsx)(c,{page:e,pageCount:120,onPageChange:t,style:{width:280}})}function y(){let[e,t]=(0,l.useState)(4);return(0,u.jsx)(c,{page:e,pageCount:9,onPageChange:t,link:e=>(0,u.jsx)(`a`,{href:`#/pagination/as-links`,"data-page":e})})}function b(){let e=a(f);return(0,u.jsxs)(i,{children:[(0,u.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Basic() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={24} onPageChange={setPage} />;
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Basic() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={24} onPageChange={setPage} />;
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Basic() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={24} onPageChange={setPage} />;
}`,key:`pagination.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(s,{id:`few-pages`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function FewPages() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function FewPages() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function FewPages() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
}`,key:`pagination.code.few-pages`},needs:{parts:[],packages:[]},title:e.few,of:m}),(0,u.jsx)(s,{id:`more-numbers`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function MoreNumbers() {
  const [page, setPage] = useState(12);
  return (
    <Pagination
      page={page}
      pageCount={40}
      siblings={2}
      onPageChange={setPage}
    />
  );
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function MoreNumbers() {
  const [page, setPage] = useState(12);
  return (
    <Pagination
      page={page}
      pageCount={40}
      siblings={2}
      onPageChange={setPage}
    />
  );
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function MoreNumbers() {
  const [page, setPage] = useState(12);
  return (
    <Pagination
      page={page}
      pageCount={40}
      siblings={2}
      onPageChange={setPage}
    />
  );
}`,key:`pagination.code.more-numbers`},needs:{parts:[],packages:[]},title:e.siblings,of:h}),(0,u.jsx)(s,{id:`sizes`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Sizes() {
  const [page, setPage] = useState(3);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Pagination
        size="regular"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
      <Pagination
        size="compact"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Sizes() {
  const [page, setPage] = useState(3);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Pagination
        size="regular"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
      <Pagination
        size="compact"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Sizes() {
  const [page, setPage] = useState(3);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Pagination
        size="regular"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
      <Pagination
        size="compact"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
    </div>
  );
}`,key:`pagination.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:g}),(0,u.jsx)(s,{id:`short-form`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function ShortForm() {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      form="short"
      page={page}
      pageCount={20}
      onPageChange={setPage}
    />
  );
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function ShortForm() {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      form="short"
      page={page}
      pageCount={20}
      onPageChange={setPage}
    />
  );
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function ShortForm() {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      form="short"
      page={page}
      pageCount={20}
      onPageChange={setPage}
    />
  );
}`,key:`pagination.code.short-form`},needs:{parts:[],packages:[]},title:e.short,note:e.shortNote,of:_}),(0,u.jsx)(s,{id:`narrow-place`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function NarrowPlace() {
  const [page, setPage] = useState(8);
  return (
    <Pagination
      page={page}
      pageCount={120}
      onPageChange={setPage}
      style={{ width: 280 }}
    />
  );
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function NarrowPlace() {
  const [page, setPage] = useState(8);
  return (
    <Pagination
      page={page}
      pageCount={120}
      onPageChange={setPage}
      style={{ width: 280 }}
    />
  );
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function NarrowPlace() {
  const [page, setPage] = useState(8);
  return (
    <Pagination
      page={page}
      pageCount={120}
      onPageChange={setPage}
      style={{ width: 280 }}
    />
  );
}`,key:`pagination.code.narrow-place`},needs:{parts:[],packages:[]},title:e.narrow,note:e.narrowNote,of:v}),(0,u.jsx)(s,{id:`as-links`,code:{ja:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function AsLinks() {
  const [page, setPage] = useState(4);
  return (
    <Pagination
      page={page}
      pageCount={9}
      onPageChange={setPage}
      link={(to) => <a href="#/pagination/as-links" data-page={to} />}
    />
  );
}`,zh:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function AsLinks() {
  const [page, setPage] = useState(4);
  return (
    <Pagination
      page={page}
      pageCount={9}
      onPageChange={setPage}
      link={(to) => <a href="#/pagination/as-links" data-page={to} />}
    />
  );
}`,en:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function AsLinks() {
  const [page, setPage] = useState(4);
  return (
    <Pagination
      page={page}
      pageCount={9}
      onPageChange={setPage}
      link={(to) => <a href="#/pagination/as-links" data-page={to} />}
    />
  );
}`,key:`pagination.code.as-links`},needs:{parts:[],packages:[]},title:e.links,note:e.linksNote,of:y})]})}export{b as default,d as meta,f as texts};