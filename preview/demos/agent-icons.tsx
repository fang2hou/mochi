import { Bot, Sparkles } from "lucide-react";
import {
  AgentFilledIcon,
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "../../registry/ui/agent-icons";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "エージェントアイコン", zh: "Agent 图标", en: "Agent icons" },
  group: "agents",
  order: 27,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    agent: "エージェント",
    subAgent: "サブエージェント",
    thinking: "思考",
    voice: "音声",
    sizes: "サイズ",
    other: "ロゴのないエージェント",
    otherNote:
      "製品ロゴが並ぶ一覧で、ロゴのないエージェントに AgentFilledIcon を使います。",
    scene: "依頼方法の選択",
    write: "文章を整える",
    split: "手分けして調べる",
    think: "じっくり考える",
    talk: "声で話す",
    advice: "良い例と避けたい例",
    adviceDo: "AI が生成した内容には、常に同じエージェントアイコンを使います。",
    adviceDont:
      "キラキラやロボットのアイコンを場所ごとに混在させないでください。",
  },
  zh: {
    basic: "基本用法",
    agent: "Agent",
    subAgent: "子 Agent",
    thinking: "思考",
    voice: "语音",
    sizes: "尺寸",
    other: "其他 Agent",
    otherNote:
      "与其他品牌图标并排展示时，用 AgentFilledIcon 代表没有专属标志的 Agent。",
    scene: "切换处理方式",
    write: "润色",
    split: "分头调研",
    think: "深入思考",
    talk: "语音对话",
    advice: "使用建议",
    adviceDo: "表示 AI 功能或 AI 生成的内容时，统一使用 Agent 图标。",
    adviceDont: "不要混用星星、大脑或机器人图标来表示 AI。",
  },
  en: {
    basic: "Basic",
    agent: "Agent",
    subAgent: "Subagent",
    thinking: "Thinking",
    voice: "Voice",
    sizes: "Sizes",
    other: "Unbranded agent",
    otherNote: "Use for an agent without its own logo alongside product logos.",
    scene: "Agent modes",
    write: "Polish",
    split: "Delegate",
    think: "Reason",
    talk: "Talk",
    advice: "Guidelines",
    adviceDo: "Use the same agent icon everywhere for AI-generated content.",
    adviceDont:
      "Don’t mix sparkles, robots, and brain icons across different AI features.",
  },
});

function Basic() {
  const t = useTexts(texts);
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>{t.agent}</span>
      </div>
      <div style={row}>
        <Icon icon={SubAgentIcon} size={20} />
        <span>{t.subAgent}</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>{t.thinking}</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>{t.voice}</span>
      </div>
    </div>
  );
}

function Sizes() {
  return (
    <Variants by="size">
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </Variants>
  );
}

function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}

function WaysToAsk() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        {t.write}
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubAgentIcon} />}>
        {t.split}
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        {t.think}
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        {t.talk}
      </Button>
    </div>
  );
}

const pair = { display: "flex", gap: "var(--group-gap)" } as const;

export default function AgentIconsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.other} note={t.otherNote} of={OtherAgent} />
      <Example title={t.scene} of={WaysToAsk} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <div style={pair}>
            <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
              {t.write}
            </Button>
            <Button tone="ghost" leading={<Icon icon={AgentIcon} />}>
              {t.agent}
            </Button>
          </div>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <div style={pair}>
            <Button tone="ai" leading={<Icon icon={Sparkles} />}>
              {t.write}
            </Button>
            <Button tone="ghost" leading={<Icon icon={Bot} />}>
              {t.agent}
            </Button>
          </div>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
