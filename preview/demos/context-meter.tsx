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
      "次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。",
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
    fullNote: "下次回复起会自动压缩早期对话，重要信息建议开启新对话。",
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
      "Older messages will be summarized starting with the next reply. Start a new chat with key details if you need exact wording.",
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
