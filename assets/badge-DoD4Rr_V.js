var e={texts:{basic:`基本用法`,sizes:`尺寸`,tones:`色調`,tonesNote:`圓點代表色調，徽章僅用來標示狀態；標籤請用 Chip，操作請用 Button。`,draft:`草稿`,selected:`已選取`,done:`已完成`,check:`待審閱`,expired:`已過期`,ai:`AI 建議`,withIcon:`搭配圖示`,withIconNote:`以圖示取代圓點時，圖示會套用該色調的顏色。`,saved:`已儲存`,left3:`剩餘 3 項`,recording:`錄音中`,scene:`用於列表`,sceneNote:`將狀態徽章靠右對齊，瀏覽列表時更容易一眼掃過。`,task1:`核對報價單金額`,task2:`敲定下次會議時間`,task3:`寄出上線時程表`,overdue:`逾期 2 天`,numberOnly:`純數字`,unread:`未讀`},code:{basic:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">已完成</Badge>;
}`,tones:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">草稿</Badge>
      <Badge tone="info">已選取</Badge>
      <Badge tone="success">已完成</Badge>
      <Badge tone="warning">待審閱</Badge>
      <Badge tone="danger">已過期</Badge>
      <Badge tone="ai">AI 建議</Badge>
    </div>
  );
}`,sizes:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">草稿</Badge>
      <Badge size="row">草稿</Badge>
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
        已儲存
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        剩餘 3 項
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        錄音中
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
      未讀
      <Badge leading={null}>12</Badge>
    </span>
  );
}`,"in-a-list":`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    { title: "核對報價單金額", tone: "warning", state: "待審閱" },
    { title: "敲定下次會議時間", tone: "success", state: "已完成" },
    { title: "寄出上線時程表", tone: "danger", state: "逾期 2 天" },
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