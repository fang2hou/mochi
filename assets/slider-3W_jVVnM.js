var e={texts:{basic:`基本用法`,withValue:`顯示標籤與數值`,percent:`百分比`,disabled:`停用`,volume:`音量`,share:`比例`,light:`亮度`,range:`區間範圍`,hours:`上班時段`,from:`開始時間`,to:`結束時間`,scene:`閱讀字級調整`,textSize:`文字大小`,text:`拖曳滑桿調整至適合閱讀的文字大小。`},code:{basic:`import { Slider } from "./ui/slider";

export function Basic() {
  return <Slider aria-label="音量" defaultValue={60} style={{ width: 360 }} />;
}`,"with-value":`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="音量" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,percent:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="比例"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,range:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="上班時段"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["開始時間", "結束時間"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,disabled:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="亮度"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,"reading-size":`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="文字大小"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        拖曳滑桿調整至適合閱讀的文字大小。
      </p>
    </div>
  );
}`}};export{e as default};