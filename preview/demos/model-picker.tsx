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

export const texts = defineTexts({
  ja: {
    basic: "モデルのみ",
    effort: "モデルと思考時間",
    effortNote: "選択を変えても幅が変わらないため、隣のボタンがずれません。",
    disabled: "無効",
    standard: "標準",
    standardNote: "ふだんの仕事に向いています",
    fast: "高速",
    fastNote: "短い質問にすぐ答えます",
    deep: "高精度",
    deepNote: "複雑な課題も丁寧に分析します",
    short: "短め",
    shortNote: "すぐに答え始めます",
    medium: "ふつう",
    mediumNote: "状況に合わせてバランスよく考えます",
    long: "長め",
    longNote: "時間をかけて多角的に確認します",
  },
  zh: {
    basic: "只选模型",
    effort: "模型与思考时间",
    effortNote: "切换选项时按钮宽度固定不变，旁边的图标不会跟着跳动。",
    disabled: "禁用",
    standard: "标准",
    standardNote: "适合日常工作",
    fast: "快速",
    fastNote: "简短的问题马上回答",
    deep: "深思",
    deepNote: "适合复杂问题，推理更深入",
    short: "较短",
    shortNote: "很快开始回答",
    medium: "适中",
    mediumNote: "兼顾响应速度与回答质量",
    long: "较长",
    longNote: "深入推理，仔细核对细节",
  },
  en: {
    basic: "Model only",
    effort: "Model and reasoning effort",
    effortNote:
      "The trigger keeps a fixed width across selections so neighboring buttons don’t shift.",
    disabled: "Disabled",
    standard: "Standard",
    standardNote: "For everyday work",
    fast: "Fast",
    fastNote: "Quick answers to short questions",
    deep: "Thorough",
    deepNote: "Takes extra time on complex tasks",
    short: "Low",
    shortNote: "Answers right away",
    medium: "Medium",
    mediumNote: "Reasons as long as needed",
    long: "High",
    longNote: "Double-checks its work on hard problems",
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
