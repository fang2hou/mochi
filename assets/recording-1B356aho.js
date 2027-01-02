var e={texts:{playing:`Lire un enregistrement`,playingNote:`Cet aperçu avance sur une horloge, sans son. Avec un fichier audio, passez () => audio.currentTime * 1000 à position.`,hearing:`Transcription en direct`,hearingNote:`heardMs indique jusqu’où la transcription est disponible. Le texte et les repères ne s’affichent que jusqu’à ce point.`,gap:`Passage inaudible`,wave:`Onde seule, sans texte`,label:`Appel avec la fleuriste`,one:`Il nous faudrait des fleurs pour douze tables.`,two:`Évitez juste ce qui sent trop fort, s’il vous plaît.`,three:`Et il faut que tout soit livré avant seize heures.`,tables:`Douze tables`,smell:`Pas de parfum fort`,time:`Livraison avant 16 h`,again:`Recommencer`},code:{playing:`import { useRef, useState } from "react";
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
      label="Appel avec la fleuriste"
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: "Il nous faudrait des fleurs pour douze tables." },
        {
          start: 9000,
          text: "Évitez juste ce qui sent trop fort, s’il vous plaît.",
        },
        {
          start: 17_000,
          text: "Et il faut que tout soit livré avant seize heures.",
        },
      ]}
      marks={[
        { id: "tables", at: 1000, label: "Douze tables" },
        { id: "smell", at: 9000, label: "Pas de parfum fort" },
        { id: "time", at: 17_000, label: "Livraison avant 16 h" },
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
        Recommencer
      </Button>
      <Recording
        label="Appel avec la fleuriste"
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          {
            start: 1000,
            text: "Il nous faudrait des fleurs pour douze tables.",
          },
          {
            start: 9000,
            text: "Évitez juste ce qui sent trop fort, s’il vous plaît.",
          },
          {
            start: 17_000,
            text: "Et il faut que tout soit livré avant seize heures.",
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
      label="Appel avec la fleuriste"
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: "Il nous faudrait des fleurs pour douze tables." },
        {
          start: 17_000,
          text: "Et il faut que tout soit livré avant seize heures.",
        },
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
      label="Appel avec la fleuriste"
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}`}};export{e as default};