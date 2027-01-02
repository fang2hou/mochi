var e={texts:{playing:`播放錄音`,playingNote:`此處無實際音訊，改以計時器推進。搭配音訊時，可將 position 設為 () => audio.currentTime * 1000。`,hearing:`即時轉寫文字`,hearingNote:`heardMs 代表目前已辨識到的毫秒數，逐字稿與重點標記只會顯示到該時間點。`,gap:`無法辨識的片段`,wave:`僅顯示波形`,label:`與花藝師通話`,one:`我們總共需要十二桌的桌花。`,two:`拜託不要選味道太濃的花材。`,three:`然後四點以前一定要全部擺好。`,tables:`十二桌桌花`,smell:`避免濃烈花香`,time:`16:00 前送達`,again:`重新播放`},code:{playing:`import { useRef, useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Playing() {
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
      label="與花藝師通話"
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: "我們總共需要十二桌的桌花。" },
        { start: 9000, text: "拜託不要選味道太濃的花材。" },
        { start: 17_000, text: "然後四點以前一定要全部擺好。" },
      ]}
      marks={[
        { id: "tables", at: 1000, label: "十二桌桌花" },
        { id: "smell", at: 9000, label: "避免濃烈花香" },
        { id: "time", at: 17_000, label: "16:00 前送達" },
      ]}
      currentMark={mark}
      onMark={(id) => {
        setMark(id);
        goTo({ tables: 1000, smell: 9000, time: 17_000 }[id] ?? 0, true);
      }}
    />
  );
}`,hearing:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Hearing() {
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
        重新播放
      </Button>
      <Recording
        label="與花藝師通話"
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          { start: 1000, text: "我們總共需要十二桌的桌花。" },
          { start: 9000, text: "拜託不要選味道太濃的花材。" },
          { start: 17_000, text: "然後四點以前一定要全部擺好。" },
        ]}
      />
    </div>
  );
}`,gap:`import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Gap() {
  return (
    <Recording
      style={{ width: 520 }}
      label="與花藝師通話"
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: "我們總共需要十二桌的桌花。" },
        { start: 17_000, text: "然後四點以前一定要全部擺好。" },
      ]}
      gaps={[{ start: 9000, end: 13_000 }]}
    />
  );
}`,"wave-alone":`import { useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function WaveAlone() {
  const [at, setAt] = useState(8000);
  return (
    <Recording
      style={{ width: 520 }}
      label="與花藝師通話"
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}`}};export{e as default};