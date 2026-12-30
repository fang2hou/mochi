import { useEffect, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Recording } from "../../registry/ui/recording";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "録音再生と文字起こし",
    zh: "录音回放与逐字稿",
    en: "Recording and transcript",
  },
  group: "voice",
};

export const texts = defineTexts({
  ja: {
    playing: "録音を再生する",
    playingNote:
      "この例は音声の代わりにタイマーで動いています。実際の音声では position に () => audio.currentTime * 1000 を渡します。",
    hearing: "文字起こしの途中経過",
    hearingNote:
      "どこまで聞き取ったかを heardMs で渡すと、そこまでのテキストと目印が表示されます。",
    gap: "聞き取れない箇所がある場合",
    wave: "波形のみ",
    label: "生花店との通話",
    one: "12卓分の装花をお願いします。",
    two: "香りの強すぎない花にしてください。",
    three: "当日は16時までに搬入をお願いします。",
    tables: "12卓分",
    smell: "強い香りは避ける",
    time: "16時までに搬入",
    again: "最初からやり直す",
  },
  zh: {
    playing: "播放录音",
    playingNote:
      "示例没有附带音频，用计时器模拟进度。接入真实音频时，把 position 设为 () => audio.currentTime * 1000。",
    hearing: "边听边转写",
    hearingNote:
      "heardMs 指定已完成转写的时间点（毫秒）。逐字稿和时间标记只显示到该位置。",
    gap: "含有听不清的片段",
    wave: "仅显示波形",
    label: "与花店的通话",
    one: "我们需要订十二桌的桌花。",
    two: "麻烦别选香味太浓的花。",
    three: "另外四点前一定要全部送到。",
    tables: "十二桌桌花",
    smell: "不要浓香",
    time: "16:00 前送到",
    again: "重新开始",
  },
  en: {
    playing: "Playing a recording",
    playingNote:
      "This preview runs on a timer without audio. For real audio, pass () => audio.currentTime * 1000 to position.",
    hearing: "Transcribing in progress",
    hearingNote:
      "heardMs sets how far transcription has reached; words and marks appear up to that point.",
    gap: "Inaudible sections",
    wave: "Waveform only",
    label: "Call with the florist",
    one: "We need flowers for twelve tables.",
    two: "Nothing that smells too strong, please.",
    three: "And everything needs to be there by four.",
    tables: "Twelve tables",
    smell: "No strong scents",
    time: "Delivery by 4:00 PM",
    again: "Start over",
  },
});

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

function Playing() {
  const t = useTexts(texts);
  const [playing, setPlaying] = useState(false);
  const [mark, setMark] = useState<string>();
  const [from, setFrom] = useState(0);
  const began = useRef(0);
  const now = () =>
    playing ? Math.min(24_000, from + performance.now() - began.current) : from;
  const goTo = (at: number, plays: boolean) => {
    began.current = performance.now();
    setFrom(at);
    setPlaying(plays);
  };
  return (
    <Recording
      style={{ width: 520 }}
      label={t.label}
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: t.one },
        { start: 9000, text: t.two },
        { start: 17_000, text: t.three },
      ]}
      marks={[
        { id: "tables", at: 1000, label: t.tables },
        { id: "smell", at: 9000, label: t.smell },
        { id: "time", at: 17_000, label: t.time },
      ]}
      currentMark={mark}
      onMark={(id) => {
        setMark(id);
        goTo({ tables: 1000, smell: 9000, time: 17_000 }[id] ?? 0, true);
      }}
    />
  );
}

function Hearing() {
  const t = useTexts(texts);
  const [heard, setHeard] = useState(12_000);
  useEffect(() => {
    if (heard >= 24_000) return undefined;
    const timer = setTimeout(() => setHeard(heard + 750), 250);
    return () => clearTimeout(timer);
  }, [heard]);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 520 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setHeard(0)}
      >
        {t.again}
      </Button>
      <Recording
        label={t.label}
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          { start: 1000, text: t.one },
          { start: 9000, text: t.two },
          { start: 17_000, text: t.three },
        ]}
      />
    </div>
  );
}

function Gap() {
  const t = useTexts(texts);
  return (
    <Recording
      style={{ width: 520 }}
      label={t.label}
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: t.one },
        { start: 17_000, text: t.three },
      ]}
      gaps={[{ start: 9000, end: 13_000 }]}
    />
  );
}

function WaveAlone() {
  const t = useTexts(texts);
  const [at, setAt] = useState(8000);
  return (
    <Recording
      style={{ width: 520 }}
      label={t.label}
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}

export default function RecordingDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.playing} note={t.playingNote} of={Playing} />
      <Example title={t.hearing} note={t.hearingNote} of={Hearing} />
      <Example title={t.gap} of={Gap} />
      <Example title={t.wave} of={WaveAlone} />
    </Examples>
  );
}
