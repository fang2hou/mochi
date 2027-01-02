var e={texts:{basic:`基本用法`,labelled:`附標籤與數值`,empty:`尚未開始`,barely:`剛起步`,complete:`已完成`,unknown:`進度未知`,tones:`色調`,importing:`匯入進度`,edges:`邊界狀態`,edgesNote:`支援 0%、極小百分比、100% 以及未知進度的動畫顯示。`,loading:`載入進度`,scene:`匯入檔案`,sceneNote:`數字跳動時會維持等寬對齊，避免版面位移。`,files:`正在匯入檔案`,done:(e,t)=>`${e} / ${t}`,back:`退回一步`,forward:`前進一步`},code:{basic:`import { Progress } from "./ui/progress";

export function Basic() {
  return <Progress value={40} label="載入進度" style={{ width: 320 }} />;
}`,tones:`import { Progress } from "./ui/progress";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress tone="success" value={18} label="匯入進度" />
      <Progress tone="accent" value={36} label="匯入進度" />
      <Progress tone="ai" value={54} label="匯入進度" />
      <Progress tone="warning" value={72} label="匯入進度" />
      <Progress tone="danger" value={90} label="匯入進度" />
    </div>
  );
}`,labelled:`import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>正在匯入檔案</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}`,empty:`import { Progress } from "./ui/progress";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={0} label="載入進度" style={{ width: 320 }} />
    </div>
  );
}`,"barely-begun":`import { Progress } from "./ui/progress";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={2} label="載入進度" style={{ width: 320 }} />
    </div>
  );
}`,complete:`import { Progress } from "./ui/progress";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={100} label="載入進度" style={{ width: 320 }} />
    </div>
  );
}`,"unknown-length":`import { Progress } from "./ui/progress";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={null} label="載入進度" style={{ width: 320 }} />
    </div>
  );
}`,"importing-files":`import { useState } from "react";
import { Button } from "./ui/button";
import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Progress value={finished} max={8}>
        <ProgressLabel>正在匯入檔案</ProgressLabel>
        <ProgressValue>{() => \`\${finished} / \${8}\`}</ProgressValue>
      </Progress>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          退回一步
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          前進一步
        </Button>
      </div>
    </div>
  );
}`}};export{e as default};