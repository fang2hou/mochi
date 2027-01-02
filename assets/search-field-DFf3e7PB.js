var e={texts:{basic:`基本用法`,withText:`預設填入關鍵字`,sizes:`尺寸`,sizesNote:``,quarter:`季度`,disabled:`停用`,scene:`篩選列表`,sceneNote:`按 Esc 可清空搜尋文字。`,search:`搜尋成員`,byName:`依姓名搜尋`,none:`找不到符合的成員`,person1:`陳冠宇`,person2:`許雅筑`,person3:`黃詩涵`,person4:`吳承翰`,person5:`林佳穎`,person6:`張哲維`},code:{basic:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,"with-text":`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="季度" />;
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
  const people = ["陳冠宇", "許雅筑", "黃詩涵", "吳承翰", "林佳穎", "張哲維"];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="搜尋成員"
        placeholder="依姓名搜尋"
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
        {found.length === 0 && <li>找不到符合的成員</li>}
      </ul>
    </div>
  );
}`}};export{e as default};