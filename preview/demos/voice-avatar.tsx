import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "../../registry/ui/agent-icons";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { VoiceAvatar, type VoiceState } from "../../registry/ui/voice-avatar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "音声アバター", zh: "语音形象", en: "Voice avatar" },
  group: "agents",
  order: 23,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    scene: "状態の切り替え",
    sceneNote:
      "聞いている間は白く起き上がり、考え中は目線を上げ、話すときは色が付いて口が動きます。",
    connecting: "接続中",
    listening: "聞き取り中",
    thinking: "思考中",
    speaking: "発話中",
    states: "状態",
    muted: "ミュート中",
    atRest: "静止状態",
    sizes: "サイズ",
  },
  zh: {
    basic: "基本用法",
    scene: "对话状态",
    sceneNote: "圆团在聆听时呈白色，思考时朝上看，说话时染上主题色并张嘴。",
    connecting: "连接",
    listening: "聆听",
    thinking: "思考",
    speaking: "说话",
    states: "状态",
    muted: "已静音",
    atRest: "静止",
    sizes: "尺寸",
  },
  en: {
    basic: "Basic",
    scene: "States",
    sceneNote:
      "The mochi stays white while listening, looks up while thinking, and turns the theme accent color with a moving mouth while speaking.",
    connecting: "Connecting",
    listening: "Listening",
    thinking: "Thinking",
    speaking: "Speaking",
    states: "States",
    muted: "Muted",
    atRest: "Idle",
    sizes: "Sizes",
  },
});

function Basic() {
  return (
    <VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}

function States() {
  return (
    <Variants by="state">
      <VoiceAvatar
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </Variants>
  );
}

function Muted() {
  return (
    <VoiceAvatar
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}

function AtRest() {
  return (
    <VoiceAvatar
      state="speaking"
      paused
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}

function Sizes() {
  return (
    <Variants by="size">
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </Variants>
  );
}

// Stands in for the level of a real voice: a while of syllables, then a pause.
function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

function Talking() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceAvatar state={state} level={voice} />
      <SegmentedControl
        shorten="auto"
        label={t.states}
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: t.connecting, short: Plug },
          { value: "listening", label: t.listening, short: Ear },
          { value: "thinking", label: t.thinking, short: ThinkingIcon },
          { value: "speaking", label: t.speaking, short: AudioLines },
        ]}
      />
    </div>
  );
}

export default function VoiceAvatarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.states} of={States} />
      <Example title={t.muted} of={Muted} />
      <Example title={t.atRest} of={AtRest} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={Talking} />
    </Examples>
  );
}
