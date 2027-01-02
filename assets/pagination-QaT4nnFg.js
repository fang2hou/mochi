var e={texts:{basic:`기본`,few:`적은 페이지 수`,sizes:`크기`,short:`간략 표시`,shortNote:`form="short"를 지정하면 현재 페이지와 전체 페이지 수만 표시합니다.`,narrow:`좁은 영역에서의 자동 전환`,narrowNote:`기본값인 form="auto"에서는 번호가 다 들어가지 않을 때 자동으로 간략 표시로 전환됩니다.`,links:`링크형 페이지 번호`,linksNote:`link를 전달하면 각 번호를 링크로 렌더링하여 페이지마다 고유 주소를 부여하고 새 탭에서 열 수 있습니다.`,siblings:`주변 페이지 표시 개수`},code:{basic:`import { useState } from "react";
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