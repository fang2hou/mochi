import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { ElapsedTime } from "../../registry/ui/elapsed-time";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { TextMorph } from "../../registry/ui/text-morph";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "経過時間", zh: "已用时间", en: "Elapsed time" },
  group: "time",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "秒が進んでも表示幅は変わりません。",
    hours: "1時間以上",
    stopped: "終了時刻の指定",
    stoppedNote: "until を渡すと、その時刻で止まります。",
    minutes: "分単位の表示",
    minutesNote:
      'unit="minutes" を指定すると分単位の整数で表示され、1分ごとに更新されます。',
    languages: "多言語表示",
    scene: "録音タイマー",
    sceneNote: "",
    paused: "停止中",
    recording: "録音中",
    resume: "再開",
    pause: "一時停止",
  },
  zh: {
    basic: "已用时间",
    basicNote: "使用等宽数字，读数跳动时整体宽度不变。",
    hours: "超过一小时",
    stopped: "已停止",
    stoppedNote: "传入 until 后，计时会定格在结束时刻。",
    minutes: "按分钟显示",
    minutesNote: '设置 unit="minutes" 后仅显示整分钟数，并随每分钟推进更新。',
    languages: "其他语言",
    scene: "录音时长",
    sceneNote: "",
    paused: "已暂停",
    recording: "录音中",
    resume: "继续",
    pause: "暂停",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Uses tabular numerals so the width stays steady as seconds tick.",
    hours: "Over an hour",
    stopped: "Stopped",
    stoppedNote: "Pass until to stop the timer at an end timestamp.",
    minutes: "Elapsed minutes",
    minutesNote:
      'Pass unit="minutes" to display whole minutes and update once per minute.',
    languages: "Other languages",
    scene: "Recording timer",
    sceneNote: "",
    paused: "Paused",
    recording: "Recording",
    resume: "Resume",
    pause: "Pause",
  },
});

function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}

function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}

function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}

function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <ElapsedTime since={since} unit="minutes" />;
}

function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <Variants by="language">
      <UiTextProvider language="ja">
        <span lang="ja">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
    </Variants>
  );
}

function Recording() {
  const t = useTexts(texts);
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <TextMorph
          text={paused ? t.paused : t.recording}
          variants={[t.paused, t.recording]}
        />{" "}
        <ElapsedTime since={since} until={pausedAt} />
      </Badge>
      <Button
        tone="ghost"
        size="small"
        leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
        onClick={toggle}
      >
        <TextMorph
          text={paused ? t.resume : t.pause}
          variants={[t.resume, t.pause]}
          align="center"
        />
      </Button>
    </div>
  );
}

export default function ElapsedTimeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.hours} of={Hours} />
      <Example title={t.stopped} note={t.stoppedNote} of={Stopped} />
      <Example title={t.minutes} note={t.minutesNote} of={Minutes} />
      <Example title={t.languages} of={OtherLanguages} />
      <Example title={t.scene} note={t.sceneNote} of={Recording} />
    </Examples>
  );
}
