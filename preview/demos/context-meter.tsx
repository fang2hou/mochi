import { ContextMeter } from "../../registry/ui/context-meter";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コンテキストメーター", zh: "上下文用量", en: "Context meter" },
  group: "agents",
  order: 4,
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

const texts = defineTexts<MeterTexts>({
  ja: {
    statesNote:
      "ホバーするか押すと内訳が開き、80%でアンバー、95%で赤に変わります。",
    enough: "通常状態",
    low: "残りが少ない状態",
    full: "上限間近",
    conversation: "これまでの会話",
    files: "添付ファイル",
    instructions: "システムプロンプト",
    lowNote: "使い終わったファイルを外すと、会話を長く続けられます。",
    fullNote:
      "次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。",
  },
  zh: {
    statesNote: "悬停或点击可查看用量明细，达 80% 变为琥珀色，95% 变为红色。",
    enough: "用量充足",
    low: "接近上限",
    full: "即将用满",
    conversation: "历史对话",
    files: "附件",
    instructions: "预设指令",
    lowNote: "移除不再需要的文件，可以聊得更久。",
    fullNote: "从下次回复起，较早内容将压缩为摘要，重要内容请移至新对话。",
  },
  en: {
    statesNote:
      "Hover or press for a breakdown of context usage; the meter turns amber at 80% and red at 95%.",
    enough: "Context usage",
    low: "Approaching limit",
    full: "Almost full",
    conversation: "Conversation history",
    files: "Attachments",
    instructions: "System instructions",
    lowNote: "Remove unused files to keep the conversation going longer.",
    fullNote:
      "Older messages are summarized starting with the next reply, so carry key details into a new chat.",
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
