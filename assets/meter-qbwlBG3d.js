var e={texts:{basic:`基本用法`,withLabel:`附標籤與數值`,tones:`色調`,tonesNote:`固定配額的用量請用 Meter；正在推進的工作進度請改用 Progress。`,usage:`目前用量`,scene:`儲存空間`,sceneNote:`每個類別的上限皆為 50 GB。`,audio:`會議錄音`,attached:`附件檔案`,exported:`匯出備份`},code:{basic:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="目前用量" style={{ width: 320 }} />;
}`,tones:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="目前用量" style={{ width: 200 }} />
      <Meter
        tone="success"
        value={36}
        label="目前用量"
        style={{ width: 200 }}
      />
      <Meter tone="ai" value={52} label="目前用量" style={{ width: 200 }} />
      <Meter
        tone="warning"
        value={68}
        label="目前用量"
        style={{ width: 200 }}
      />
      <Meter tone="danger" value={84} label="目前用量" style={{ width: 200 }} />
    </div>
  );
}`,"with-label":`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>附件檔案</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,storage:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>會議錄音</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>附件檔案</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>匯出備份</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`}};export{e as default};