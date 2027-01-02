var e={texts:{basic:`Exemple de base`,few:`Peu de pages`,sizes:`Tailles`,short:`Format court`,shortNote:`form="short" affiche uniquement la page active et le nombre total de pages.`,narrow:`Espace restreint`,narrowNote:`Avec la valeur par défaut form="auto", les numéros laissent place au format court dès que l’espace manque.`,links:`Pages sous forme de liens`,linksNote:`link affiche chaque numéro comme un lien afin que chaque page ait sa propre adresse et puisse s’ouvrir dans un nouvel onglet.`,siblings:`Plus de numéros autour de la page active`},code:{basic:`import { useState } from "react";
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