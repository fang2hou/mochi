var e={texts:{basic:`Exemple de base`,scene:`États`,sceneNote:`Le mochi reste blanc à l’écoute, lève les yeux pendant la réflexion et prend la couleur d’accent du thème en remuant la bouche quand il parle.`,connecting:`Connexion`,listening:`Écoute`,thinking:`Réflexion`,speaking:`Parole`,states:`États`,muted:`Micro coupé`,atRest:`Au repos`,sizes:`Tailles`},code:{basic:`import { VoiceAvatar } from "./ui/voice-avatar";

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
        label="États"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "Connexion", short: Plug },
          { value: "listening", label: "Écoute", short: Ear },
          { value: "thinking", label: "Réflexion", short: ThinkingIcon },
          { value: "speaking", label: "Parole", short: AudioLines },
        ]}
      />
    </div>
  );
}`}};export{e as default};