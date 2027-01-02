var e={texts:{playing:`녹음 재생`,playingNote:`이 예시에서는 실제 음성 대신 타이머가 돌아갑니다. 오디오를 연결할 때는 position에 () => audio.currentTime * 1000을 넘깁니다.`,hearing:`실시간 받아쓰기`,hearingNote:`변환된 지점을 heardMs로 넘기면 그 위치까지만 텍스트와 표시가 나타납니다.`,gap:`알아들을 수 없는 구간`,wave:`파형만 표시`,label:`꽃집 통화 녹음`,one:`테이블 열두 개에 올릴 꽃장식이 필요합니다.`,two:`식사 자리라 향이 너무 강한 꽃은 빼 주세요.`,three:`그리고 네 시 전까지는 세팅이 끝나야 합니다.`,tables:`테이블 12개`,smell:`강한 향 제외`,time:`16시 전 세팅`,again:`처음부터`},code:{playing:`import { useRef, useState } from "react";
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
      label="꽃집 통화 녹음"
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: "테이블 열두 개에 올릴 꽃장식이 필요합니다." },
        { start: 9000, text: "식사 자리라 향이 너무 강한 꽃은 빼 주세요." },
        { start: 17_000, text: "그리고 네 시 전까지는 세팅이 끝나야 합니다." },
      ]}
      marks={[
        { id: "tables", at: 1000, label: "테이블 12개" },
        { id: "smell", at: 9000, label: "강한 향 제외" },
        { id: "time", at: 17_000, label: "16시 전 세팅" },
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
        처음부터
      </Button>
      <Recording
        label="꽃집 통화 녹음"
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          { start: 1000, text: "테이블 열두 개에 올릴 꽃장식이 필요합니다." },
          { start: 9000, text: "식사 자리라 향이 너무 강한 꽃은 빼 주세요." },
          {
            start: 17_000,
            text: "그리고 네 시 전까지는 세팅이 끝나야 합니다.",
          },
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
      label="꽃집 통화 녹음"
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: "테이블 열두 개에 올릴 꽃장식이 필요합니다." },
        { start: 17_000, text: "그리고 네 시 전까지는 세팅이 끝나야 합니다." },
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
      label="꽃집 통화 녹음"
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}`}};export{e as default};