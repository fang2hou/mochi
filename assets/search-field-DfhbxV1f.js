var e={texts:{basic:`기본`,withText:`검색어가 입력된 상태`,sizes:`크기`,sizesNote:``,quarter:`분기`,disabled:`비활성화`,scene:`목록 실시간 필터링`,sceneNote:`Esc를 누르면 입력한 검색어가 바로 지워집니다.`,search:`멤버 검색`,byName:`이름으로 검색`,none:`일치하는 멤버가 없습니다`,person1:`김서연`,person2:`박지훈`,person3:`이수빈`,person4:`정우진`,person5:`최유진`,person6:`한동현`},code:{basic:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,"with-text":`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="분기" />;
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
  const people = ["김서연", "박지훈", "이수빈", "정우진", "최유진", "한동현"];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="멤버 검색"
        placeholder="이름으로 검색"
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
        {found.length === 0 && <li>일치하는 멤버가 없습니다</li>}
      </ul>
    </div>
  );
}`}};export{e as default};