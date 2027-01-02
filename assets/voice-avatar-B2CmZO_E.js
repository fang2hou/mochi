var e={texts:{basic:`基本用法`,scene:`狀態切換`,sceneNote:`聆聽時 mochi 為白色，思考時會往上看，說話時則轉為主題強調色並隨語音張口。`,connecting:`連線中`,listening:`聆聽中`,thinking:`思考中`,speaking:`說話中`,states:`狀態`,muted:`已靜音`,atRest:`待機`,sizes:`尺寸`},code:{basic:`import { VoiceAvatar } from "./ui/voice-avatar";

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
        label="狀態"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "連線中", short: Plug },
          { value: "listening", label: "聆聽中", short: Ear },
          { value: "thinking", label: "思考中", short: ThinkingIcon },
          { value: "speaking", label: "說話中", short: AudioLines },
        ]}
      />
    </div>
  );
}`}};export{e as default};