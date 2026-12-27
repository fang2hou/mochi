import { Meter, MeterLabel, MeterValue } from "../../registry/ui/meter";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メーター", zh: "用量条", en: "Meter" },
  group: "display",
  order: 6,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    withLabel: "ラベルと現在値",
    tones: "トーン",
    tonesNote:
      "上限に対する現在の使用量を示します。処理の進行状況にはプログレスバーを使います。",
    usage: "使用量",
    scene: "ストレージ使用量",
    sceneNote: "上限はそれぞれ50GBです。",
    audio: "録音データ",
    attached: "添付ファイル",
    exported: "書き出し",
  },
  zh: {
    basic: "基本用法",
    withLabel: "带标签与数值",
    tones: "色调",
    tonesNote: "用来展示空间或额度的已用占比；任务执行进度改用进度条。",
    usage: "用量",
    scene: "存储空间",
    sceneNote: "每一类最多可用 50 GB。",
    audio: "录音",
    attached: "附件",
    exported: "导出文件",
  },
  en: {
    basic: "Basic",
    withLabel: "With label and value",
    tones: "Tones",
    tonesNote:
      "Use Meter for usage against a fixed quota, and Progress for tasks moving toward completion.",
    usage: "Usage",
    scene: "Storage",
    sceneNote: "Each category has a 50 GB limit.",
    audio: "Recordings",
    attached: "Attachments",
    exported: "Exports",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Meter value={60} label={t.usage} style={{ width: 320 }} />;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Meter tone="accent" value={20} label={t.usage} style={{ width: 200 }} />
      <Meter tone="success" value={36} label={t.usage} style={{ width: 200 }} />
      <Meter tone="ai" value={52} label={t.usage} style={{ width: 200 }} />
      <Meter tone="warning" value={68} label={t.usage} style={{ width: 200 }} />
      <Meter tone="danger" value={84} label={t.usage} style={{ width: 200 }} />
    </Variants>
  );
}

function WithLabel() {
  const t = useTexts(texts);
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>{t.attached}</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}

function Storage() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>{t.audio}</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>{t.attached}</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>{t.exported}</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}

export default function MeterDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.tonesNote} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.withLabel} of={WithLabel} />
      <Example title={t.scene} note={t.sceneNote} of={Storage} />
    </Examples>
  );
}
