var e={texts:{basic:`기본`,sizes:`크기`,tones:`톤`,tonesNote:`앞쪽 점이 톤을 나타내며 배지는 상태만 표시하므로, 태그에는 Chip을, 동작에는 Button을 씁니다.`,draft:`초안`,selected:`선택됨`,done:`완료`,check:`검토 필요`,expired:`만료됨`,ai:`AI 제안`,withIcon:`아이콘 포함`,withIconNote:`점 대신 아이콘을 넣으면 해당 톤의 색상이 적용됩니다.`,saved:`저장됨`,left3:`3개 남음`,recording:`녹음 중`,scene:`목록에서 상태 표시`,sceneNote:`상태 배지는 한눈에 훑어보기 쉽도록 행 오른쪽 끝에 배치합니다.`,task1:`견적서 금액 재확인`,task2:`다음 회의 일정 잡기`,task3:`출시 일정 공유`,overdue:`2일 지남`,numberOnly:`숫자만 표시`,unread:`읽지 않음`},code:{basic:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">완료</Badge>;
}`,tones:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">초안</Badge>
      <Badge tone="info">선택됨</Badge>
      <Badge tone="success">완료</Badge>
      <Badge tone="warning">검토 필요</Badge>
      <Badge tone="danger">만료됨</Badge>
      <Badge tone="ai">AI 제안</Badge>
    </div>
  );
}`,sizes:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">초안</Badge>
      <Badge size="row">초안</Badge>
    </div>
  );
}`,"with-icon":`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        저장됨
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        3개 남음
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        녹음 중
      </Badge>
    </div>
  );
}`,"number-only":`import { Badge } from "./ui/badge";

export function NumberOnly() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--group-gap)",
      }}
    >
      읽지 않음
      <Badge leading={null}>12</Badge>
    </span>
  );
}`,"in-a-list":`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    { title: "견적서 금액 재확인", tone: "warning", state: "검토 필요" },
    { title: "다음 회의 일정 잡기", tone: "success", state: "완료" },
    { title: "출시 일정 공유", tone: "danger", state: "2일 지남" },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`}};export{e as default};