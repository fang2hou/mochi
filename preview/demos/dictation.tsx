import { useEffect, useState } from "react";
import { Composer } from "../../registry/ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "../../registry/ui/dictation";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "音声入力", zh: "语音输入", en: "Dictation" },
  group: "agents",
  order: 20,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    asking: "マイクの許可待ち",
    listening: "聞き取り中",
    refused: "マイク未許可",
    silent: "無音",
    broken: "中断",
    sample: "会議室を予約してください。",
    scene: "音声入力",
    sceneNote:
      "音声認識はアプリ側で行い、未確定の語句は uncertain に渡すと薄く表示されます。",
    pieces: [
      ["金曜日の"],
      ["午後に", "五号に"],
      ["空いている"],
      ["会議室を"],
      ["探して", "さがして"],
      ["ください。"],
    ],
    states: "状態",
    statesNote: "途中で切れても、聞き取れたテキストはそのまま残せます。",
    heard: "途中で切れたとき",
  },
  zh: {
    basic: "基本用法",
    asking: "请求麦克风权限",
    listening: "正在聆听",
    refused: "无麦克风权限",
    silent: "未检测到声音",
    broken: "连接中断",
    sample: "帮我订一间会议室。",
    scene: "配合消息输入框",
    sceneNote:
      "识别中的临时字词显示为浅色，点击完成后可修改再发送。这是界面演示，不会实际录音。",
    pieces: [
      ["帮我找一间"],
      ["周五下午"],
      ["有空的", "有孔的"],
      ["会议室"],
      ["。"],
    ],
    states: "状态",
    statesNote: "连接中断时，已识别的文字仍会保留。",
    heard: "中断后保留文字",
  },
  en: {
    basic: "Basic",
    asking: "Microphone permission",
    listening: "Listening",
    refused: "Denied",
    silent: "No speech detected",
    broken: "Interrupted",
    sample: "Book a conference room for tomorrow.",
    scene: "Live dictation",
    sceneNote:
      "Interim words appear muted until finalized, and users can edit the text before sending. This demo doesn’t record any audio.",
    pieces: [
      ["Find a"],
      [" meeting room", " meeting rum"],
      [" that’s free"],
      [" on Friday"],
      [" afternoon."],
    ],
    states: "States",
    statesNote:
      "If dictation drops mid-sentence, any words already transcribed stay in the input.",
    heard: "Interrupted with text",
  },
});

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

function Basic() {
  const t = useTexts(texts);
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
              setText(text + t.sample);
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}

function Asking() {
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
}

function Listening() {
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
}

function Refused() {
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
}

function Silent() {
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
}

function Broken() {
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
}

function BrokenWithWords() {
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
}

// Words as a service recognises them: the last two may still turn out otherwise.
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

// Stands in for the level of a real voice.
function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

function Speaking() {
  const t = useTexts(texts);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= t.pieces.length;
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
  const heard = heardAfter(t.pieces, count);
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
}

export default function DictationDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.asking} of={Asking} />
      <Example title={t.listening} of={Listening} />
      <Example title={t.refused} of={Refused} />
      <Example title={t.silent} of={Silent} />
      <Example title={t.broken} of={Broken} />
      <Example title={t.heard} note={t.statesNote} of={BrokenWithWords} />
      <Example title={t.scene} note={t.sceneNote} of={Speaking} />
    </Examples>
  );
}
