var e={texts:{basic:`기본`,withLabel:`레이블과 수치 표시`,tones:`톤`,tonesNote:`정해진 한도 대비 사용량에는 사용량 미터를, 완료를 향해 가는 작업에는 진행률 표시줄을 사용합니다.`,usage:`사용량`,scene:`저장 공간`,sceneNote:`항목마다 50GB 한도가 적용됩니다.`,audio:`녹음 파일`,attached:`첨부 파일`,exported:`내보낸 파일`},code:{basic:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="사용량" style={{ width: 320 }} />;
}`,tones:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="사용량" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="사용량" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="사용량" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="사용량" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="사용량" style={{ width: 200 }} />
    </div>
  );
}`,"with-label":`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>첨부 파일</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,storage:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>녹음 파일</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>첨부 파일</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>내보낸 파일</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`}};export{e as default};