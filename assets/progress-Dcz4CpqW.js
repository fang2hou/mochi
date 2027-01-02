var e={texts:{basic:`기본`,labelled:`레이블과 수치 표시`,empty:`0% 상태`,barely:`0% 직후`,complete:`완료`,unknown:`진행률 미정`,tones:`톤`,importing:`가져오기 진행률`,edges:`경계 상태`,edgesNote:`0%, 0에 가까운 값, 100%, 진행률을 알 수 없는 로딩 상태를 모두 자연스럽게 표현합니다.`,loading:`불러오기 진행률`,scene:`파일 가져오기`,sceneNote:`숫자가 바뀌어도 카운터 너비가 일정하게 유지되어 레이아웃 밀림이 생기지 않습니다.`,files:`파일 가져오는 중`,done:(e,t)=>`${t}개 중 ${e}개`,back:`이전 단계`,forward:`다음 단계`},code:{basic:`import { Progress } from "./ui/progress";

export function Basic() {
  return <Progress value={40} label="불러오기 진행률" style={{ width: 320 }} />;
}`,tones:`import { Progress } from "./ui/progress";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress tone="success" value={18} label="가져오기 진행률" />
      <Progress tone="accent" value={36} label="가져오기 진행률" />
      <Progress tone="ai" value={54} label="가져오기 진행률" />
      <Progress tone="warning" value={72} label="가져오기 진행률" />
      <Progress tone="danger" value={90} label="가져오기 진행률" />
    </div>
  );
}`,labelled:`import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>파일 가져오는 중</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}`,empty:`import { Progress } from "./ui/progress";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={0} label="불러오기 진행률" style={{ width: 320 }} />
    </div>
  );
}`,"barely-begun":`import { Progress } from "./ui/progress";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={2} label="불러오기 진행률" style={{ width: 320 }} />
    </div>
  );
}`,complete:`import { Progress } from "./ui/progress";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={100} label="불러오기 진행률" style={{ width: 320 }} />
    </div>
  );
}`,"unknown-length":`import { Progress } from "./ui/progress";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={null} label="불러오기 진행률" style={{ width: 320 }} />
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
        <ProgressLabel>파일 가져오는 중</ProgressLabel>
        <ProgressValue>{() => \`\${8}개 중 \${finished}개\`}</ProgressValue>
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
          이전 단계
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          다음 단계
        </Button>
      </div>
    </div>
  );
}`}};export{e as default};