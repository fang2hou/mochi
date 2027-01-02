var e={texts:{basic:`기본`,silent:`무음`,quiet:`작은 소리`,loud:`큰 소리`,slider:`슬라이더 연동`,scene:`말하기 반응`,sceneNote:`음량에 따라 가운데부터 바깥쪽으로 막대가 움직이고 조용할 때는 평평하게 멈춥니다. 동작 줄이기 설정이 켜져 있으면 고정된 막대 하나로 표시됩니다.`,speak:`말하기`,states:`음량 단계`,level:`음량`},code:{basic:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Basic() {
  return <AudioVisualizer level={0.6} style={{ width: 160 }} />;
}`,silent:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0} style={{ width: 160 }} />
    </div>
  );
}`,quiet:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0.3} style={{ width: 160 }} />
    </div>
  );
}`,loud:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={1} style={{ width: 160 }} />
    </div>
  );
}`,"with-slider":`import { useState } from "react";
import { Slider } from "./ui/slider";
import { AudioVisualizer } from "./ui/audio-visualizer";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <AudioVisualizer level={level} style={{ width: 160 }} />
      <Slider
        label="음량"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`,speaking:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { AudioVisualizer } from "./ui/audio-visualizer";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <AudioVisualizer
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        말하기
      </Toggle>
    </div>
  );
}`}};export{e as default};