var e={texts:{basic:`기본`,scene:`상태 변화`,sceneNote:`듣는 동안에는 흰색을 유지하고, 생각할 때는 위를 올려다보며, 말할 때는 테마 강조 색상으로 바뀌어 입을 움직입니다.`,connecting:`연결 중`,listening:`듣는 중`,thinking:`생각 중`,speaking:`말하는 중`,states:`상태`,muted:`음소거`,atRest:`대기`,sizes:`크기`},code:{basic:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Basic() {
  return (
    <VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`,states:`import { VoiceAvatar } from "./ui/voice-avatar";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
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
    </div>
  );
}`,muted:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Muted() {
  return (
    <VoiceAvatar
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,"at-rest":`import { VoiceAvatar } from "./ui/voice-avatar";

export function AtRest() {
  return (
    <VoiceAvatar
      state="speaking"
      paused
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,sizes:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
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
    </div>
  );
}`,talking:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceAvatar, type VoiceState } from "./ui/voice-avatar";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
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
        label="상태"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "연결 중", short: Plug },
          { value: "listening", label: "듣는 중", short: Ear },
          { value: "thinking", label: "생각 중", short: ThinkingIcon },
          { value: "speaking", label: "말하는 중", short: AudioLines },
        ]}
      />
    </div>
  );
}`}};export{e as default};