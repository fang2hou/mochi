var e={texts:{basic:`기본`,withValue:`레이블과 현재 값 표시`,percent:`백분율`,disabled:`비활성화`,volume:`음량`,share:`비중`,light:`화면 밝기`,range:`범위 지정`,hours:`업무 시간`,from:`시작 시각`,to:`종료 시각`,scene:`글자 크기 조절`,textSize:`글자 크기`,text:`읽기 편한 글자 크기로 조절해 보세요.`},code:{basic:`import { Slider } from "./ui/slider";

export function Basic() {
  return <Slider aria-label="음량" defaultValue={60} style={{ width: 360 }} />;
}`,"with-value":`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="음량" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,percent:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="비중"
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
      label="업무 시간"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["시작 시각", "종료 시각"]}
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
      label="화면 밝기"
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
        label="글자 크기"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        읽기 편한 글자 크기로 조절해 보세요.
      </p>
    </div>
  );
}`}};export{e as default};