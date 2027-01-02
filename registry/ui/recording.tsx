"use client";

import { Play } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { Icon, PauseGlyph } from "./icon";
import { still } from "./glide";
import { classes } from "./part";
import {
  type RecordingSpan,
  type SaidWords,
  shareOf,
  wavePath,
  wordsAt,
} from "./recording-moments";
import { ScrollArea } from "./scroll-area";
import { formatElapsed } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { everyFrame } from "./voice-motion";
import "./recording.css";

export type { RecordingSpan, SaidWords } from "./recording-moments";

export interface RecordingMark {
  readonly id: string;
  readonly at: number;
  readonly label: string;
}

export interface RecordingProps extends Omit<
  ComponentProps<"section">,
  "children"
> {
  /** Which recording it is. */
  readonly label: string;
  /** How long the recording is, in milliseconds. */
  readonly durationMs: number;
  /**
   * Where it plays, in milliseconds. A function is asked in every frame and renders nothing: `() => audio.currentTime *
   * 1000`.
   */
  readonly position: number | (() => number);
  /** Says that it is playing, so that the button pauses it. */
  readonly playing?: boolean;
  /** Called with `true` to play and `false` to pause; the app moves the sound. */
  readonly onPlayingChange?: (playing: boolean) => void;
  /** Called with the place to go to, in milliseconds from the beginning. */
  readonly onSeek?: (at: number) => void;
  /** How loud it is from 0 to 1, in even steps over the whole length, 60 to 120 of them. */
  readonly levels: readonly number[];
  /** How far it has been turned into text, in milliseconds. Without it all of it is. */
  readonly heardMs?: number;
  /** What was said, each passage with its time. Nobody is named, for who speaks is not known. */
  readonly words?: readonly SaidWords[];
  /** The passages that could not be understood, each with its beginning and end. */
  readonly gaps?: readonly RecordingSpan[];
  /** The moments that count, each with its `id`, its time and its name. */
  readonly marks?: readonly RecordingMark[];
  /** The id of the moment that is chosen. */
  readonly currentMark?: string;
  /** Called with the id of the moment that was pressed. */
  readonly onMark?: (id: string) => void;
  /** Your own words for the button that plays. */
  readonly playLabel?: string;
  /** Your own words for the button that pauses. */
  readonly pauseLabel?: string;
  /** Your own words for the slider for the place, for a screen reader. */
  readonly positionLabel?: string;
  /** Your own words for the heading over what was said. */
  readonly transcriptLabel?: string;
  /** Your own words for a passage that could not be understood. */
  readonly lostText?: ReactNode;
}

const seekStepMs = 1000;

// A recording with its words and the moments that count in it. The sound itself belongs to the app.
export function Recording({
  label,
  durationMs,
  position,
  playing = false,
  onPlayingChange,
  onSeek,
  levels,
  heardMs = durationMs,
  words = [],
  gaps,
  marks = [],
  currentMark,
  onMark,
  playLabel,
  pauseLabel,
  positionLabel,
  transcriptLabel,
  lostText,
  className,
  ...rest
}: RecordingProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: {
        play: "再生",
        pause: "一時停止",
        position: "再生位置",
        transcript: "文字起こし",
        lost: "聞き取れませんでした",
      },
      zh: {
        play: "播放",
        pause: "暂停",
        position: "播放位置",
        transcript: "逐字稿",
        lost: "未听清",
      },
      "zh-Hant": {
        play: "播放",
        pause: "暫停",
        position: "播放進度",
        transcript: "逐字稿",
        lost: "這段聽不清楚",
      },
      ko: {
        play: "재생",
        pause: "일시정지",
        position: "재생 위치",
        transcript: "녹취록",
        lost: "알아들을 수 없음",
      },
      fr: {
        play: "Lire",
        pause: "Pause",
        position: "Position de lecture",
        transcript: "Transcription",
        lost: "Passage inaudible",
      },
      en: {
        play: "Play",
        pause: "Pause",
        position: "Playback position",
        transcript: "Transcript",
        lost: "Inaudible",
      },
    },
    {
      play: playLabel,
      pause: pauseLabel,
      position: positionLabel,
      transcript: transcriptLabel,
    },
  );
  const track = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const asked = useRef(position);
  const [second, setSecond] = useState(() =>
    Math.floor((typeof position === "function" ? position() : position) / 1000),
  );

  useLayoutEffect(() => {
    asked.current = position;
    const element = track.current;
    if (element === null) return undefined;
    const draw = () => {
      const { current } = asked;
      const at = typeof current === "function" ? current() : current;
      element.style.setProperty(
        "--recording-at",
        `${(shareOf(at, durationMs) * 100).toFixed(3)}%`,
      );
      setSecond(Math.floor(at / 1000));
    };
    draw();
    if (!playing || typeof position !== "function") return undefined;
    return everyFrame(element, () => {
      draw();
      return 0;
    }).stop;
  }, [position, playing, durationMs]);

  const isHearing = heardMs < durationMs;
  const lines = useMemo(
    () =>
      [
        ...words.map((said) => ({ ...said, isLost: false })),
        ...(gaps ?? []).map(({ start }) => ({ start, text: "", isLost: true })),
      ].toSorted((one, other) => one.start - other.start),
    [words, gaps],
  );
  const shownLines = isHearing
    ? lines.filter(({ start }) => start <= heardMs)
    : lines;
  const current = isHearing
    ? shownLines.length - 1
    : wordsAt(lines, second * 1000 + 999);

  // The words that are said stand in the middle of the window, also when somebody has scrolled away.
  useEffect(() => {
    const view = viewport.current;
    const line = view?.querySelector<HTMLElement>("[data-current]");
    if (!view || !line) return;
    const box = view.getBoundingClientRect();
    const place = line.getBoundingClientRect();
    view.scrollTo({
      top:
        view.scrollTop + place.top - box.top - (box.height - place.height) / 2,
      behavior: still() ? "auto" : "smooth",
    });
  }, [current]);

  const path = useMemo(
    () => wavePath(levels, durationMs, gaps),
    [levels, durationMs, gaps],
  );
  const wave = (
    <svg
      className="ui-recording__wave"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path d={path} vectorEffect="non-scaling-stroke" />
    </svg>
  );
  const clock = formatElapsed(second * 1000, locale);
  return (
    <section
      aria-label={label}
      {...rest}
      className={classes("ui-recording", className)}
      data-hearing={isHearing || undefined}
    >
      <div className="ui-recording__player">
        <IconButton
          label={playing ? text.pause : text.play}
          size="small"
          tone="secondary"
          disabled={isHearing || onPlayingChange === undefined}
          onClick={() => onPlayingChange?.(!playing)}
        >
          {playing ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        </IconButton>
        <div
          ref={track}
          className="ui-recording__track"
          style={
            {
              "--recording-heard": `${shareOf(heardMs, durationMs) * 100}%`,
            } as CSSProperties
          }
        >
          <div className="ui-recording__strip">
            {(gaps ?? []).map(({ start, end }) => (
              <span
                key={start}
                className="ui-recording__gap"
                style={{
                  insetInlineStart: `${shareOf(start, durationMs) * 100}%`,
                  width: `${shareOf(end - start, durationMs) * 100}%`,
                }}
              />
            ))}
            {wave}
            <span className="ui-recording__part" data-part="heard">
              <span>{wave}</span>
            </span>
            <span className="ui-recording__part" data-part="played">
              <span>{wave}</span>
            </span>
            <span className="ui-recording__needle" />
            <input
              type="range"
              className="ui-recording__seek ui-touch"
              aria-label={text.position}
              aria-valuetext={clock}
              min={0}
              max={durationMs}
              step={seekStepMs}
              value={Math.min(second * 1000, durationMs)}
              disabled={isHearing || onSeek === undefined}
              onChange={(event) => onSeek?.(event.currentTarget.valueAsNumber)}
            />
          </div>
          {marks.length > 0 && (
            <div className="ui-recording__marks">
              {marks.map(({ id, at, label: name }) => (
                <button
                  key={id}
                  type="button"
                  className="ui-recording__mark ui-touch"
                  aria-label={`${formatElapsed(at, locale)} ${name}`}
                  aria-pressed={id === currentMark}
                  disabled={onMark === undefined}
                  style={{
                    insetInlineStart: `${shareOf(at, durationMs) * 100}%`,
                  }}
                  onClick={() => onMark?.(id)}
                />
              ))}
            </div>
          )}
        </div>
        <span className="ui-recording__clock ui-tabular">
          {clock}
          <span> / {formatElapsed(durationMs, locale)}</span>
        </span>
      </div>
      {lines.length > 0 && (
        <ScrollArea
          viewportRef={viewport}
          className="ui-recording__words"
          viewportProps={{
            tabIndex: 0,
            role: "group",
            "aria-label": text.transcript,
          }}
        >
          <ol className="ui-recording__lines">
            {shownLines.map(({ start, text: said, isLost }, index) => (
              <li
                key={start}
                data-current={index === current || undefined}
                data-lost={isLost || undefined}
              >
                <span className="ui-recording__at ui-tabular ui-chrome">
                  {formatElapsed(start, locale)}
                </span>
                <span>{isLost ? (lostText ?? text.lost) : said}</span>
              </li>
            ))}
          </ol>
        </ScrollArea>
      )}
    </section>
  );
}
