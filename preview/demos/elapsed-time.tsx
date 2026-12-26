import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { ElapsedTime } from "../../registry/ui/elapsed-time";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { ElapsedMinutes } from "../../registry/ui/elapsed-minutes";
import { StableWidthText } from "../../registry/ui/stable-width-text";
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
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "カウントアップ",
    basicNote: "数字だけを更新し、秒が進んでも幅は変わりません。",
    hours: "1時間以上",
    stopped: "停止状態",
    stoppedNote: "until を渡すと、その時刻で止まります。",
    minutes: "経過分数（ElapsedMinutes）",
    minutesNote: "15秒ごとに表示を更新します。",
    languages: "多言語表示",
    scene: "録音タイマー",
    sceneNote: "一時停止すると止まり、再開すると続きから進みます。",
    paused: "停止中",
    recording: "録音中",
    resume: "再開する",
    pause: "一時停止",
  },
  zh: {
    basic: "正在走的计时",
    basicNote: "只有数字自己重绘，宽度不随秒数变化。",
    hours: "超过一小时",
    stopped: "停住的时间",
    stoppedNote: "传入 until，就停在那个时刻。",
    minutes: "过去的分钟",
    minutesNote: "每 15 秒更新一次。",
    languages: "其他语言",
    scene: "录音时长",
    sceneNote: "暂停时停住，继续后接着数。",
    paused: "已暂停",
    recording: "录音中",
    resume: "继续",
    pause: "暂停",
  },
  en: {
    basic: "A running clock",
    basicNote:
      "Only the figures are drawn again, and the width holds from second to second.",
    hours: "Past an hour",
    stopped: "Standing still",
    stoppedNote: "Given until, it stops at that moment.",
    minutes: "Minutes gone by",
    minutesNote: "Brought up to date every 15 seconds.",
    languages: "Other languages",
    scene: "Time of a recording",
    sceneNote: "It stops when you pause and goes on from there.",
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
  return <ElapsedMinutes since={since} />;
}

function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <Variants by="language">
      <UiTextProvider language="ja">
        <span lang="ja">
          <ElapsedMinutes since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <ElapsedMinutes since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <ElapsedMinutes since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <ElapsedMinutes since={since} />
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
        <StableWidthText
          current={paused ? t.paused : t.recording}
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
        <StableWidthText
          current={paused ? t.resume : t.pause}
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
