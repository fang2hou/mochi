import { useState } from "react";
import { ModelPicker } from "../../registry/ui/model-picker";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "モデルピッカー", zh: "模型选择器", en: "Model picker" },
  group: "agents",
  order: 3,
};

const texts = defineTexts({
  ja: {
    basic: "モデルのみ",
    effort: "モデルと思考量",
    effortNote: "選択を変えても幅が変わらないため、隣のボタンがずれません。",
    disabled: "無効",
    standard: "標準",
    standardNote: "ふだんの仕事に向いています",
    fast: "高速",
    fastNote: "短い質問にすぐ答えます",
    deep: "熟考",
    deepNote: "込み入った課題に時間をかけます",
    short: "短め",
    shortNote: "すぐに答え始めます",
    medium: "ふつう",
    mediumNote: "必要なだけ考えます",
    long: "長め",
    longNote: "答えを何度も確かめます",
  },
  zh: {
    basic: "仅选模型",
    effort: "模型和思考时间",
    effortNote: "切换选项时宽度保持不变，避免相邻按钮位移。",
    disabled: "禁用",
    standard: "标准",
    standardNote: "适合日常工作",
    fast: "快速",
    fastNote: "简短的问题马上回答",
    deep: "深思",
    deepNote: "遇到复杂的问题多花些时间",
    short: "较短",
    shortNote: "很快开始回答",
    medium: "适中",
    mediumNote: "需要多久就想多久",
    long: "较长",
    longNote: "反复核对答案",
  },
  en: {
    basic: "Model only",
    effort: "Model and reasoning effort",
    effortNote:
      "Width stays fixed across selections, with no layout shift for adjacent buttons.",
    disabled: "Disabled",
    standard: "Standard",
    standardNote: "For everyday work",
    fast: "Fast",
    fastNote: "Quick answers to short questions",
    deep: "Thorough",
    deepNote: "Deeper reasoning for complex work",
    short: "Brief",
    shortNote: "Answers right away",
    medium: "Normal",
    mediumNote: "Reasons as long as needed",
    long: "Long",
    longNote: "Verifies its answer multiple times",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: t.standard, note: t.standardNote },
        { value: "fast", label: t.fast, note: t.fastNote },
        { value: "deep", label: t.deep, note: t.deepNote },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}

function WithEffort() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: t.standard, note: t.standardNote },
        { value: "fast", label: t.fast, note: t.fastNote },
        { value: "deep", label: t.deep, note: t.deepNote },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: t.short, note: t.shortNote },
        { value: "medium", label: t.medium, note: t.mediumNote },
        { value: "long", label: t.long, note: t.longNote },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: t.standard }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: t.medium }]}
      effort="medium"
    />
  );
}

export default function ModelPickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.effort} note={t.effortNote} of={WithEffort} />
      <Example title={t.disabled} of={Disabled} />
    </Examples>
  );
}
