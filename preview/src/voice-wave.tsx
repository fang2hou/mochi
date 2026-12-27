import { type CSSProperties, useEffect, useRef } from "react";
import { still } from "../../registry/ui/glide";
import { useRestsSince } from "./rest";
import "./voice-wave.css";

interface VoiceWaveProps {
  readonly lines: readonly {
    readonly share: number;
    readonly delayMs: number;
  }[];
  // In pixels: from line to line, and of the longest one from the middle to where its round end begins.
  readonly step: number;
  readonly thick: number;
  readonly reach: number;
  // How much is left of a line in its quietest moment, and how long it takes to get there.
  readonly quiet: number;
  readonly waveMs: number;
}

const easeInOut = "cubic-bezier(0.65, 0, 0.35, 1)";

// A voice that goes on by itself. A line that is scaled is painted anew in every frame; two halves that slide behind the
// middle are only moved. By a script and not by the sheet, for with a rule of the sheet the browser wakes the page at the
// end of each round, and so many lines out of step end one in every frame.
export function VoiceWave({
  lines,
  step,
  thick,
  reach,
  quiet,
  waveMs,
}: VoiceWaveProps) {
  const wave = useRef<HTMLSpanElement>(null);
  const moving = useRef<readonly Animation[]>([]);
  const rests = useRestsSince(wave) !== undefined;
  useEffect(() => {
    if (wave.current === null || still()) return undefined;
    const halves = [...wave.current.children];
    const animations = halves.flatMap((half) =>
      lines.flatMap(
        ({ share, delayMs }, index) =>
          half.children[index]?.animate(
            {
              translate: [share * quiet, share].map(
                (long) => `0 ${reach * (1 - long)}px`,
              ),
            },
            {
              duration: waveMs,
              delay: delayMs,
              easing: easeInOut,
              direction: "alternate",
              iterations: Infinity,
            },
          ) ?? [],
      ),
    );
    moving.current = animations;
    return () => {
      for (const animation of animations) animation.cancel();
    };
  }, [lines, reach, quiet, waveMs]);
  useEffect(() => {
    for (const animation of moving.current)
      if (rests) animation.pause();
      else animation.play();
  }, [rests]);
  const half = (
    <span className="pv-wave__half" style={{ height: reach + thick / 2 }}>
      {lines.map(({ share }, index) => (
        <span
          key={index}
          style={{ "--share": share.toFixed(3) } as CSSProperties}
        />
      ))}
    </span>
  );
  return (
    <span
      ref={wave}
      className="pv-wave"
      style={
        {
          "--step": `${step}px`,
          "--thick": `${thick}px`,
          "--reach": `${reach}px`,
        } as CSSProperties
      }
    >
      {half}
      {half}
    </span>
  );
}
