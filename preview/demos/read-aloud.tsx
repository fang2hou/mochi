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
  group: "voice",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    centered: "単独で中央に置く",
    centeredNote:
      "単独で使うときは centered を指定すると、停止ボタンの有無にかかわらず中央に揃います。",
    scene: "回答の読み上げ",
    sceneNote:
      "MessageActions の末尾に置くと、停止ボタンが出ても隣のボタンがずれません。このデモでは音声を再生せず、6秒で終了します。",
    answer:
      "会議室は金曜日の15時から空いています。予約する場合は参加人数を教えてください。",
    states: "状態",
    disabled: "無効",
  },
  zh: {
    basic: "基本用法",
    centered: "单独居中",
    centeredNote:
      "单独使用时加上 centered，无论停止按钮是否出现，都会居中显示。",
    scene: "语音朗读",
    sceneNote:
      "朗读时停止按钮出现在最右侧，不挤动前面的按钮。这是界面演示，没有声音，6 秒后自动结束。",
    answer: "会议室周五下午三点以后空着，需要预订的话告诉我参会人数就行。",
    states: "状态",
    disabled: "禁用",
  },
  en: {
    basic: "Basic",
    centered: "Centered on its own",
    centeredNote:
      "Set centered when it stands alone, so it stays in the middle with or without the stop button.",
    scene: "Read aloud",
    sceneNote:
      "Place ReadAloud last in MessageActions so the stop button doesn’t shift neighboring icons. This demo plays no audio and finishes after six seconds.",
    answer:
      "The conference room is open on Friday from 3:00 PM. Let me know the headcount if you’d like me to book it.",
    states: "States",
    disabled: "Disabled",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>{t.answer}</MessageContent>
      <MessageActions>
        <ReadAloud state={state} onStateChange={setState} />
      </MessageActions>
    </Message>
  );
}

function Centered() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} centered />;
}

function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <Variants by="state">
      <ReadAloud state={first} onStateChange={setFirst} centered />
      <ReadAloud state={second} onStateChange={setSecond} centered />
      <ReadAloud state={third} onStateChange={setThird} centered />
    </Variants>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>{t.answer}</MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
      </MessageActions>
    </Message>
  );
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
      <Example title={t.centered} note={t.centeredNote} of={Centered} />
      <Example title={t.states} of={States} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} note={t.sceneNote} of={Answer} />
    </Examples>
  );
}
