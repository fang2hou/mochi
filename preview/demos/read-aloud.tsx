import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "../../registry/ui/message";
import { ReadAloud, type Reading } from "../../registry/ui/read-aloud";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "読み上げ", zh: "语音朗读", en: "Read aloud" },
  group: "agents",
  order: 24,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    scene: "回答の読み上げ",
    sceneNote:
      "停止ボタンは末尾に表示されるためほかのボタンがずれず、音声は再生せずに6秒で完了します。",
    answer:
      "会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。",
    states: "状態",
    disabled: "無効",
  },
  zh: {
    basic: "基本用法",
    scene: "语音朗读",
    sceneNote:
      "停止按钮追加在末尾，其余按钮不会位移。示例无音频，6 秒后自动结束。",
    answer: "会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。",
    states: "状态",
    disabled: "禁用",
  },
  en: {
    basic: "Basic",
    scene: "Read aloud",
    sceneNote:
      "The stop button appears last to avoid layout shift. Audio is simulated and ends after six seconds.",
    answer:
      "The conference room is open on Friday from 3:00 PM. Let me know the headcount if you’d like me to book it.",
    states: "States",
    disabled: "Disabled",
  },
});

function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} />;
}

function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <Variants by="state">
      <ReadAloud state={first} onStateChange={setFirst} />
      <ReadAloud state={second} onStateChange={setSecond} />
      <ReadAloud state={third} onStateChange={setThird} />
    </Variants>
  );
}

function Disabled() {
  return <ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
}

function Answer() {
  const t = useTexts(texts);
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>{t.answer}</MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}

export default function ReadAloudDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.states} of={States} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} note={t.sceneNote} of={Answer} />
    </Examples>
  );
}
