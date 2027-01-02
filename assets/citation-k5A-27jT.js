var e={texts:{basic:`行內引用`,list:`來源清單`,scene:`附引用來源的回覆`,sceneNote:`滑鼠移入或將焦點移至引用編號，即可預覽來源摘錄。`,first:`未休完的特休最多可遞延 5 天至隔年`,second:`，遞延天數需於 3月31日前休畢`,third:`。請於 12月19日前完成主管簽核，1 月的假別餘額才會顯示`,end:`。`,sources:[{title:`請假辦法第 4 條`,place:`員工手冊`,excerpt:`當年度未休畢之特別休假，最多得遞延 5 日至次一年度。`,href:`#source`},{title:`遞延特休的使用期限到什麼時候？`,place:`人資常見問題`,excerpt:`遞延天數須於 3月31日前休畢，逾期即失效。`,href:`#source`},{title:`2026 年度假勤結算公告`,place:`公司公告`,excerpt:`於 12月19日前完成簽核之申請，將於 1 月顯示於假別餘額。`}]},code:{basic:`import { type Source, InlineCitation } from "./ui/citation";

export function Basic() {
  const policy: Source = {
    title: "請假辦法第 4 條",
    place: "員工手冊",
    excerpt: "當年度未休畢之特別休假，最多得遞延 5 日至次一年度。",
    href: "#source",
  }!;
  return (
    <p style={{ width: 480, margin: 0 }}>
      未休完的特休最多可遞延 5 天至隔年
      <InlineCitation number={1} source={policy} />。
    </p>
  );
}`,"list-only":`import { SourceList } from "./ui/citation";

export function ListOnly() {
  return (
    <SourceList
      sources={[
        {
          title: "請假辦法第 4 條",
          place: "員工手冊",
          excerpt: "當年度未休畢之特別休假，最多得遞延 5 日至次一年度。",
          href: "#source",
        },
        {
          title: "遞延特休的使用期限到什麼時候？",
          place: "人資常見問題",
          excerpt: "遞延天數須於 3月31日前休畢，逾期即失效。",
          href: "#source",
        },
        {
          title: "2026 年度假勤結算公告",
          place: "公司公告",
          excerpt: "於 12月19日前完成簽核之申請，將於 1 月顯示於假別餘額。",
        },
      ]}
    />
  );
}`,answer:`import { type Source, SourceList, InlineCitation } from "./ui/citation";

export function Answer() {
  const sources: readonly Source[] = [
    {
      title: "請假辦法第 4 條",
      place: "員工手冊",
      excerpt: "當年度未休畢之特別休假，最多得遞延 5 日至次一年度。",
      href: "#source",
    },
    {
      title: "遞延特休的使用期限到什麼時候？",
      place: "人資常見問題",
      excerpt: "遞延天數須於 3月31日前休畢，逾期即失效。",
      href: "#source",
    },
    {
      title: "2026 年度假勤結算公告",
      place: "公司公告",
      excerpt: "於 12月19日前完成簽核之申請，將於 1 月顯示於假別餘額。",
    },
  ];
  const [policy, answers, notice] = sources as [Source, Source, Source];
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 640,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <p style={{ margin: 0 }}>
        未休完的特休最多可遞延 5 天至隔年
        <InlineCitation number={1} source={policy} />
        ，遞延天數需於 3月31日前休畢
        <InlineCitation number={2} source={answers} />
        。請於 12月19日前完成主管簽核，1 月的假別餘額才會顯示
        <InlineCitation number={3} source={notice} />。
      </p>
      <SourceList sources={sources} />
    </div>
  );
}`}};export{e as default};