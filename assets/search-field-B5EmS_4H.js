var e={texts:{basic:`Exemple de base`,withText:`Prérempli`,sizes:`Tailles`,sizesNote:``,quarter:`trimestre`,disabled:`Désactivé`,scene:`Filtrer une liste`,sceneNote:`Appuyez sur Échap pour vider la recherche.`,search:`Rechercher un membre`,byName:`Rechercher par nom`,none:`Aucun membre trouvé`,person1:`Claire Moreau`,person2:`Thomas Laurent`,person3:`Inès Bernard`,person4:`Lucas Petit`,person5:`Aminata Diallo`,person6:`Julien Garnier`},code:{basic:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,"with-text":`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="trimestre" />;
}`,disabled:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`,sizes:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`,"finding-a-person":`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
  const people = [
    "Claire Moreau",
    "Thomas Laurent",
    "Inès Bernard",
    "Lucas Petit",
    "Aminata Diallo",
    "Julien Garnier",
  ];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="Rechercher un membre"
        placeholder="Rechercher par nom"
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
        {found.length === 0 && <li>Aucun membre trouvé</li>}
      </ul>
    </div>
  );
}`}};export{e as default};