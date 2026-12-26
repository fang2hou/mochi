import { useState } from "react";
import { Slider } from "../../registry/ui/slider";
import { Toggle } from "../../registry/ui/toggle";
import { AudioVisualizer } from "../../registry/ui/audio-visualizer";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "オーディオビジュアライザー",
    zh: "音频可视化",
    en: "Audio visualizer",
  },
  group: "agents",
  order: 22,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    silent: "無音",
    quiet: "小音量",
    loud: "大音量",
    slider: "音量の調整",
    scene: "発話中の動作",
    sceneNote:
      "音量に応じて中央から外へ広がり、無音時は点のまま静止します。動きを減らす設定では1本のバーになります。",
    speak: "話す",
    states: "サイズ",
    level: "音量",
  },
  zh: {
    basic: "基本用法",
    silent: "静音",
    quiet: "小声",
    loud: "大声",
    slider: "手动调节音量",
    scene: "随音量变化",
    sceneNote:
      "波形从中间向两侧扩散，静音时为一排圆点；开启系统“减弱动态效果”后显示为静态横条。",
    speak: "说话",
    states: "音量",
    level: "音量",
  },
  en: {
    basic: "Basic",
    silent: "Silent",
    quiet: "Quiet",
    loud: "Loud",
    slider: "With slider",
    scene: "Speaking",
    sceneNote:
      "Animates outward from the center during speech and stands still in silence. Reduced motion shows a single static bar.",
    speak: "Speak",
    states: "Level",
    level: "Level",
  },
});

function Basic() {
  return <AudioVisualizer level={0.6} style={{ width: 160 }} />;
}

function Silent() {
  return (
    <Variants by="level">
      <AudioVisualizer level={0} style={{ width: 160 }} />
    </Variants>
  );
}

function Quiet() {
  return (
    <Variants by="level">
      <AudioVisualizer level={0.3} style={{ width: 160 }} />
    </Variants>
  );
}

function Loud() {
  return (
    <Variants by="level">
      <AudioVisualizer level={1} style={{ width: 160 }} />
    </Variants>
  );
}

function WithSlider() {
  const t = useTexts(texts);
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
        label={t.level}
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
}

// Stands in for the level of a real voice.
function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

function Speaking() {
  const t = useTexts(texts);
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
        {t.speak}
      </Toggle>
    </div>
  );
}

export default function AudioVisualizerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.silent} of={Silent} />
      <Example title={t.quiet} of={Quiet} />
      <Example title={t.loud} of={Loud} />
      <Example title={t.slider} of={WithSlider} />
      <Example title={t.scene} note={t.sceneNote} of={Speaking} />
    </Examples>
  );
}
