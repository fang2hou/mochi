import { ContextMeter } from "../../registry/ui/context-meter";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コンテキスト使用量", zh: "上下文用量", en: "Context meter" },
  group: "conversation",
};

interface MeterTexts {
  readonly statesNote: string;
  readonly enough: string;
  readonly low: string;
  readonly full: string;
  readonly conversation: string;
  readonly files: string;
  readonly instructions: string;
  readonly lowNote: string;
  readonly fullNote: string;
}

export const texts = defineTexts<MeterTexts>({
  ja: {
    statesNote:
      "ホバーまたはクリックで内訳が開き、80%でオレンジ、95%で赤に変わります。",
    enough: "通常状態",
    low: "残りわずか",
    full: "上限間近",
    conversation: "これまでの会話",
    files: "添付ファイル",
    instructions: "システムプロンプト",
    lowNote: "使い終わったファイルを外すと、会話を長く続けられます。",
    fullNote:
      "この例では、次の返信からアプリが以前のメッセージを要約します。原文を残したい場合は、必要な箇所を新しいチャットにコピーしてください。",
  },
  zh: {
    statesNote: "悬停或点击查看明细，满 80% 变橙色，满 95% 变红色。",
    enough: "用量充足",
    low: "接近上限",
    full: "即将用满",
    conversation: "历史对话",
    files: "附件",
    instructions: "预设指令",
    lowNote: "移除不需要的附件，可腾出更多对话空间。",
    fullNote:
      "此示例假定应用从下一次回复起总结早期消息。需要保留原文时，请把相关内容复制到新对话。",
  },
  en: {
    statesNote:
      "Hover or press the ring for a token breakdown. It turns amber at 80% and red at 95%.",
    enough: "Context usage",
    low: "Approaching limit",
    full: "Almost full",
    conversation: "Conversation history",
    files: "Attachments",
    instructions: "System instructions",
    lowNote: "Remove unused files to keep the conversation going longer.",
    fullNote:
      "In this example, the app summarizes older messages starting with the next reply. If you need the exact wording, copy the original text into a new chat.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        [t.conversation, 46_000],
        [t.files, 32_000],
        [t.instructions, 6000],
      ]}
    />
  );
}

function AlmostUsed() {
  const t = useTexts(texts);
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        [t.conversation, 71_000],
        [t.files, 91_000],
        [t.instructions, 6000],
      ]}
      note={t.lowNote}
    />
  );
}

function Full() {
  const t = useTexts(texts);
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        [t.conversation, 97_000],
        [t.files, 91_000],
        [t.instructions, 6000],
      ]}
      note={t.fullNote}
    />
  );
}

export default function ContextMeterDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.enough} note={t.statesNote} of={Basic} />
      <Example title={t.low} of={AlmostUsed} />
      <Example title={t.full} of={Full} />
    </Examples>
  );
}
