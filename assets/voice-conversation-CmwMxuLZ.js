var e={texts:{basic:`기본`,scene:`실시간 음성 대화`,sceneNote:`에이전트가 말하는 도중에 끼어들어 말하거나 Esc를 눌러 음성 모드를 끝낼 수 있습니다. 이 데모의 음성은 시뮬레이션입니다.`,states:`상태`,statesNote:`음성 클라이언트의 실시간 음량과 자막 텍스트를 그대로 연결하세요.`,names:{connecting:`연결 중`,listening:`듣는 중`,thinking:`생각 중`,speaking:`말하는 중`},question:[[`주문한 물품은`],[` 언제쯤`,` 어제쯤`],[` 도착하나요?`]],answer:[`1월 15일`,` 오전에`,` 도착할 예정이에요.`]},code:{basic:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,states:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["1월 15일", " 오전에", " 도착할 예정이에요."];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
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
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`,talking:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["1월 15일", " 오전에", " 도착할 예정이에요."];
  const question = [
    ["주문한 물품은"],
    [" 언제쯤", " 어제쯤"],
    [" 도착하나요?"],
  ];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`}};export{e as default};