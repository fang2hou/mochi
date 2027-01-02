var e={texts:{basic:`基本用法`,few:`頁數較少`,sizes:`尺寸`,short:`簡短顯示`,shortNote:`設定 form="short" 時只會顯示目前頁碼與總頁數。`,narrow:`窄版自動切換`,narrowNote:`預設為 form="auto"，當空間放不下頁碼時會自動改為簡短顯示。`,links:`連結分頁`,linksNote:`傳入 link 會將各頁碼繪製為超連結，讓每個頁面擁有獨立網址並可在新分頁開啟。`,siblings:`增加相鄰頁碼數量`},code:{basic:`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function Basic() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={24} onPageChange={setPage} />;
}`,"few-pages":`import { useState } from "react";
import { Pagination } from "./ui/pagination";

export function FewPages() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
}`,"more-numbers":`import { useState } from "react";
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
}`,sizes:`import { useState } from "react";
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
}`,"short-form":`import { useState } from "react";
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
}`,"narrow-place":`import { useState } from "react";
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
}`,"as-links":`import { useState } from "react";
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
}`}};export{e as default};