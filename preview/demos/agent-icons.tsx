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
  title: { ja: "エージェントアイコン", zh: "智能体图标", en: "Agent icons" },
  group: "agents",
  order: 27,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    agent: "エージェント",
    subAgent: "サブエージェント",
    thinking: "考える",
    voice: "音声",
    sizes: "サイズ",
    other: "ほかのエージェント",
    otherNote: "製品のロゴが並ぶ列で、ロゴのないエージェントに使います。",
    scene: "依頼方法の選択",
    write: "文章を整える",
    split: "手分けして調べる",
    think: "じっくり考える",
    talk: "声で話す",
    advice: "使い分け",
    adviceDo: "AI が書いたものには、常に同じエージェントのアイコンを使います。",
    adviceDont: "きらめきやロボットのアイコンを場所ごとに使い分けません。",
  },
  zh: {
    basic: "基本用法",
    agent: "智能体",
    subAgent: "子智能体",
    thinking: "思考",
    voice: "语音",
    sizes: "尺寸",
    other: "其他智能体",
    otherNote: "在一排产品图标中，代表没有专属图标的智能体。",
    scene: "切换处理方式",
    write: "润色",
    split: "分头查",
    think: "深入思考",
    talk: "语音对话",
    advice: "用法建议",
    adviceDo: "AI 生成的内容始终使用同一个智能体图标。",
    adviceDont: "统一使用智能体图标，不要混用星星、机器人等图案。",
  },
  en: {
    basic: "Basic",
    agent: "Agent",
    subAgent: "Subagent",
    thinking: "Thinking",
    voice: "Voice",
    sizes: "Sizes",
    other: "Generic agent",
    otherNote: "Use for an agent without its own logo alongside product logos.",
    scene: "Agent modes",
    write: "Polish",
    split: "Split search",
    think: "Reason",
    talk: "Talk",
    advice: "Guidelines",
    adviceDo: "Use the same agent icon everywhere for AI-generated content.",
    adviceDont: "Don’t use stars in one place and a robot in another.",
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
