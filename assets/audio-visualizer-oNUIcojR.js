var e={texts:{basic:`基本用法`,silent:`靜音`,quiet:`輕聲`,loud:`大聲`,slider:`搭配滑桿測試`,scene:`說話動態`,sceneNote:`音波條會隨音量由中央向外跳動，安靜時恢復平直；開啟減少動態效果時則顯示為單一靜態橫條。`,speak:`說話`,states:`音量大小`,level:`音量`},code:{basic:`import { AudioVisualizer } from "./ui/audio-visualizer";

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
        label="音量"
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
        說話
      </Toggle>
    </div>
  );
}`}};export{e as default};