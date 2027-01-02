var e={texts:{basic:`Exemple de base`,silent:`Silence`,quiet:`Voix basse`,loud:`Voix forte`,slider:`Avec curseur`,scene:`En train de parler`,sceneNote:`Les barres s’animent depuis le centre selon le volume de la voix et s’aplatissent au silence. Si la réduction des animations est activée, une barre fixe s’affiche.`,speak:`Parler`,states:`Niveau`,level:`Niveau`},code:{basic:`import { AudioVisualizer } from "./ui/audio-visualizer";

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
        label="Niveau"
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
        Parler
      </Toggle>
    </div>
  );
}`}};export{e as default};