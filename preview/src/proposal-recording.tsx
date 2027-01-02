import { Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import { Button, IconButton } from "../../registry/ui/button";
import { DrawnCheck } from "../../registry/ui/feedback";
import { FindingList } from "../../registry/ui/finding-list";
import { still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import { Notice } from "../../registry/ui/notice";
import { Recording } from "../../registry/ui/recording";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { SourceConflict } from "../../registry/ui/source-conflict";
import type { WorkProps } from "./chat-works";
import { useMomentPlayer } from "./moment-player";
import { sourceIcons, useProposalWords } from "./proposal-sources";
import {
  lostSpan,
  momentIds,
  moments,
  type MomentId,
  type Premises,
  recordingMs,
} from "./proposal-state";
import "./agent-work.css";
import "./proposal-work.css";

interface Kept {
  readonly heard: number;
  readonly stopped: boolean;
  readonly lost: "lost" | "trying" | "understood";
  readonly waits?: boolean;
  readonly budget?: Premises["budget"] | undefined;
}

const begins: Kept = { heard: 0, stopped: false, lost: "lost" };

const hearingMs = 9000;
const tickMs = 240;
const momentMs = 7000;
const tryingMs = 1900;

// Two slow waves and a quick one, so that it looks like people who take turns.
export const levels: readonly number[] = Array.from(
  { length: 96 },
  (_, index) =>
    0.18 +
    0.5 * Math.abs(Math.sin(index * 0.37) * Math.cos(index * 0.11)) +
    0.3 * Math.abs(Math.sin(index * 2.3)),
);

const lostSpans = [lostSpan];

const kindOf = (id: MomentId): "wish" | "limit" | "question" => {
  if (id === "photos") return "question";
  return id === "season" || id === "start" || id === "budget"
    ? "limit"
    : "wish";
};

// The recording becomes text while one watches, and what counts in it comes to stand below.
export function ProposalRecording({
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const { t, money, clock } = useProposalWords();
  const now = (kept as Kept | undefined) ?? begins;
  const { heard, stopped, lost, budget } = now;
  const isHeard = heard >= recordingMs;
  const keep = useCallback(
    (next: Partial<Kept>) => {
      const all = { ...now, ...next };
      onKeep({ ...all, waits: all.stopped || all.heard >= recordingMs });
    },
    [now, onKeep],
  );
  const player = useMomentPlayer(recordingMs);
  const [current, setCurrent] = useState<MomentId>();
  const choice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHeard || stopped) return undefined;
    const timer = window.setTimeout(
      () =>
        keep({
          heard: still()
            ? recordingMs
            : Math.min(recordingMs, heard + (recordingMs * tickMs) / hearingMs),
        }),
      tickMs,
    );
    return () => window.clearTimeout(timer);
  }, [heard, isHeard, stopped, keep]);
  useEffect(() => {
    if (lost !== "trying") return undefined;
    const timer = window.setTimeout(
      () => keep({ lost: "understood" }),
      tryingMs,
    );
    return () => window.clearTimeout(timer);
  }, [lost, keep]);

  const isLost = lost !== "understood";
  const known = momentIds.filter((id) => id !== "care" || !isLost);
  const found = known.filter((id) => moments[id] <= heard);
  const playMoment = (id: MomentId) => {
    setCurrent(id);
    player.play(moments[id], moments[id] + momentMs);
  };
  const quoteOf = (id: MomentId | "noted") => {
    const { before, words, after } = t.quotes[id];
    return before + words + after;
  };
  const isGapHeard = heard >= lostSpan.end;
  return (
    <Card
      size="small"
      className="pv-work pv-proposal ui-lined"
      aria-label={t.documents.recording.name}
    >
      <Recording
        label={t.documents.recording.file}
        durationMs={recordingMs}
        heardMs={heard}
        levels={levels}
        words={known.map((id) => ({ start: moments[id], text: quoteOf(id) }))}
        gaps={isLost ? lostSpans : []}
        marks={found.map((id) => ({
          id,
          at: moments[id],
          label: t.findings[id],
        }))}
        currentMark={current}
        onMark={(id) => playMoment(id as MomentId)}
        position={player.position}
        playing={player.playing}
        onPlayingChange={(playing) =>
          playing ? player.play() : player.pause()
        }
        onSeek={player.seek}
      />
      <p className="pv-proposal__aside">{t.silent}</p>
      {found.length > 0 && (
        <FindingList
          label={t.found}
          findings={found.map((id) => ({
            id,
            kind: t.kinds[kindOf(id)],
            text: t.findings[id],
            place: clock(moments[id]),
            plays: true,
            open: kindOf(id) === "question",
          }))}
          current={current}
          onSelect={(id) => playMoment(id as MomentId)}
        />
      )}
      {isGapHeard && isLost && (
        <Notice
          tone="warning"
          title={t.lost(clock(lostSpan.start), clock(lostSpan.end))}
          actions={
            <Button
              tone="secondary"
              size="compact"
              disabled={lost === "trying" || delivered}
              onClick={() => keep({ lost: "trying" })}
            >
              {lost === "trying" ? (
                <ShimmerText>{t.trying}</ShimmerText>
              ) : (
                t.again
              )}
            </Button>
          }
        >
          {t.lostNote}
        </Notice>
      )}
      {isHeard && (
        <div ref={choice}>
          <SourceConflict
            title={t.conflict}
            value={budget}
            locked={delivered}
            onValueChange={(value) => {
              keep({ budget: value as Kept["budget"] });
              // The button that was pressed is gone.
              requestAnimationFrame(() =>
                choice.current
                  ?.querySelector<HTMLElement>(
                    ".ui-source-conflict__foot button",
                  )
                  ?.focus({ preventScroll: true }),
              );
            }}
            sources={[
              {
                value: "said",
                label: money.write(t.budgets.said),
                icon: sourceIcons.recording,
                source: t.documents.recording.name,
                place: clock(moments.budget),
                quote: quoteOf("budget"),
                choose: t.use(money.write(t.budgets.said)),
                action: (
                  <IconButton
                    label={t.playMoment(clock(moments.budget))}
                    size="compact"
                    tone="plain"
                    onClick={() => playMoment("budget")}
                  >
                    <Icon icon={Play} size={14} />
                  </IconButton>
                ),
              },
              {
                value: "noted",
                label: money.write(t.budgets.noted),
                icon: sourceIcons.notes,
                source: t.documents.notes.name,
                place: t.pages.noted,
                quote: quoteOf("noted"),
                choose: t.use(money.write(t.budgets.noted)),
              },
            ]}
          />
        </div>
      )}
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!delivered}>
        <div className="pv-work__foot">
          {isHeard ? (
            <>
              <p>{budget === undefined ? t.decideFirst : t.writeNote}</p>
              {delivered ? (
                <span className="pv-work__done">
                  <DrawnCheck size={16} />
                  {t.handedOn}
                </span>
              ) : (
                <Button
                  tone="primary"
                  disabled={budget === undefined || lost === "trying"}
                  onClick={() =>
                    budget !== undefined &&
                    onDeliver("decided", {
                      budget,
                      heard: isLost ? "no" : "yes",
                    })
                  }
                >
                  {t.write}
                </Button>
              )}
            </>
          ) : (
            <>
              <span className="pv-proposal__state ui-tabular">
                {stopped
                  ? t.reading.stopped
                  : t.hearing(clock(heard), clock(recordingMs))}
              </span>
              <Button
                tone="secondary"
                onClick={() => keep({ stopped: !stopped })}
              >
                {stopped ? t.goOn : t.stop}
              </Button>
            </>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
