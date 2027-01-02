var e={texts:{basic:`기본`,asking:`마이크 권한 요청`,listening:`듣는 중`,refused:`권한 거부됨`,silent:`음성이 감지되지 않음`,broken:`연결 끊김`,sample:`내일 쓸 회의실 하나 예약해 주세요.`,scene:`실시간 음성 입력`,sceneNote:`확정 전 어절은 흐리게 표시되며 전송하기 전에 텍스트를 수정할 수 있습니다. 이 데모는 실제 음성을 녹음하지 않습니다.`,pieces:[[`금요일 오후에`],[` 회의실`,` 회이실`],[` 비어 있는지`],[` 확인해`],[` 주세요.`]],states:`상태`,statesNote:`받아쓰기가 중간에 끊기더라도 이미 변환된 텍스트는 입력창에 그대로 남습니다.`,heard:`입력 도중 끊김`},code:{basic:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "내일 쓸 회의실 하나 예약해 주세요.");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,asking:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,listening:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,refused:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,silent:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,broken:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,"broken-with-words":`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        hasText
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,speaking:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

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

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 5;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [
      ["금요일 오후에"],
      [" 회의실", " 회이실"],
      [" 비어 있는지"],
      [" 확인해"],
      [" 주세요."],
    ],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`}};export{e as default};