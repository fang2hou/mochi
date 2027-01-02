import { ArrowLeft, History } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ChangeSummary } from "../../registry/ui/proposed-change";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { TextMorph } from "../../registry/ui/text-morph";
import { VersionList } from "../../registry/ui/version-list";
import type { WorkProps } from "./chat-works";
import { ProposalCheck } from "./proposal-check";
import { useProposalHistory, type VersionName } from "./proposal-history";
import { passages, ProposalPaper, useDraftText } from "./proposal-paper";
import { useProposalWords } from "./proposal-sources";
import {
  dateOf,
  has,
  itemsOf,
  openPoints,
  type PlaceId,
  type Premises,
  sumOf,
  type WishId,
  withTaken,
} from "./proposal-state";
import "./agent-work.css";
import "./proposal-work.css";

const passageMs = 460;
const settlingMs = 1500;
const sendingMs = 1300;
const afterDoneMs = 900;

// The proposal is written in its place, adjusted there and sent from there.
export function ProposalDraft({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const words = useProposalWords();
  const { t, money } = words;
  const premises = useMemo<Premises>(
    () => ({
      budget: work.given?.["budget"] === "noted" ? "noted" : "said",
      heard: work.given?.["heard"] === "yes",
    }),
    [work],
  );
  const history = useProposalHistory(kept, passages.length, onKeep);
  const { now, draft, shown, last, change } = history;
  const { written, stopped, suggested, checking } = now;
  const { textOf, date } = useDraftText(words, premises);
  const [open, setOpen] = useState<string>();
  const [passage, setPassage] = useState<string>();
  const [settling, setSettling] = useState<readonly string[]>();
  const { state, run } = useFeedback();
  const card = useRef<HTMLDivElement>(null);
  const isWritten = written >= passages.length;
  const isLooking = shown !== last;

  useEffect(() => {
    if (isWritten || stopped) return undefined;
    const timer = window.setTimeout(
      () => change({ written: still() ? passages.length : written + 1 }),
      passageMs,
    );
    return () => window.clearTimeout(timer);
  }, [written, isWritten, stopped, change]);
  useEffect(() => {
    if (settling === undefined) return undefined;
    const timer = window.setTimeout(() => setSettling(undefined), settlingMs);
    return () => window.clearTimeout(timer);
  }, [settling]);

  const goTo = (id: string) => {
    const place = card.current?.querySelector<HTMLElement>(
      `[data-thread="${id}"]`,
    );
    place?.scrollIntoView({
      block: "center",
      behavior: still() ? "auto" : "smooth",
    });
    place?.focus({ preventScroll: true });
  };
  const nameOf = (name: VersionName): string => {
    if (name.kind === "wish") return t.wishes[name.wish].label;
    if (name.kind === "returned") return t.returned(nameOf(name.of));
    return name.kind === "first" ? t.first : t.byHand;
  };
  const take = (places: readonly PlaceId[]) => {
    if (suggested === undefined || places.length === 0) return;
    setSettling([
      suggested.from,
      ...places.filter((place) => place !== suggested.from),
      ...(places.includes("photosPrice") ? ["sum"] : []),
    ]);
    history.take(places);
  };
  const points = openPoints(draft, premises);
  const priceOf = (version: typeof draft) =>
    money.write(sumOf(itemsOf(version, premises), t.prices));
  const sum = priceOf(draft);
  const outcomeOf = (wish: WishId): string => {
    const next = withTaken(draft, history.takable);
    if (wish === "cheaper") return `${t.total} ${sum} → ${priceOf(next)}`;
    if (wish === "march")
      return `${t.phases.launch} ${date(dateOf("launch", true))}`;
    return t.fewer;
  };

  const foot = (): { readonly mode: string; readonly bar: ReactNode } => {
    if (delivered)
      return {
        mode: "sent",
        bar: (
          <div className="pv-work__foot">
            <strong className="pv-proposal__sum">{sum}</strong>
            <span className="pv-work__done">
              <DrawnCheck size={16} />
              {t.sent}
            </span>
          </div>
        ),
      };
    if (!isWritten)
      return {
        mode: "writing",
        bar: (
          <div className="pv-work__foot">
            <span className="pv-proposal__state">
              {stopped ? (
                t.reading.stopped
              ) : (
                <ShimmerText>{t.writing}</ShimmerText>
              )}
            </span>
            <Button
              tone="secondary"
              onClick={() => change({ stopped: !stopped })}
            >
              {stopped ? t.goOn : t.stop}
            </Button>
          </div>
        ),
      };
    if (isLooking)
      return {
        mode: "looking",
        bar: (
          <div className="pv-work__foot">
            <span className="pv-proposal__state">
              {t.looking(nameOf(shown.name))}
            </span>
            <span className="pv-proposal__pair">
              <Button tone="quiet" onClick={() => history.look(undefined)}>
                {t.toLatest}
              </Button>
              <Button tone="primary" onClick={() => history.restore(shown.id)}>
                {t.restore}
              </Button>
            </span>
          </div>
        ),
      };
    if (suggested !== undefined)
      return {
        mode: "suggested",
        bar: (
          <div className="pv-proposal__summary">
            <ChangeSummary
              form="bar"
              title={t.wishes[suggested.wish].label}
              places={suggested.open.map((id) => ({ id, label: t.places[id] }))}
              outcome={outcomeOf(suggested.wish)}
              onPlace={goTo}
              onLeaveAll={() => history.leave(suggested.open)}
              onTakeAll={
                history.takable.length > 0
                  ? () => take(history.takable)
                  : undefined
              }
            />
          </div>
        ),
      };
    if (checking)
      return {
        mode: "checking",
        bar: (
          <div className="pv-work__foot">
            <Button
              tone="quiet"
              leading={<Icon icon={ArrowLeft} />}
              disabled={state !== "idle"}
              onClick={() => change({ checking: false })}
            >
              {t.back}
            </Button>
            <FeedbackButton
              tone="primary"
              feedback={state}
              onClick={() =>
                void run(async () => {
                  await new Promise((done) => setTimeout(done, sendingMs));
                  window.setTimeout(
                    () => onDeliver("sent", { sum, contact: t.contact }),
                    afterDoneMs,
                  );
                })
              }
            >
              {t.send(t.contact)}
            </FeedbackButton>
          </div>
        ),
      };
    return {
      mode: "ready",
      bar: (
        <div className="pv-work__foot">
          <span className="pv-proposal__facts">
            <TextMorph className="pv-proposal__sum ui-tabular" text={sum} />
            {points.length === 0 ? (
              <span>{t.noPoints}</span>
            ) : (
              <Button
                tone="warning-soft"
                size="compact"
                onClick={() => {
                  const at = points.findIndex((point) => point === open);
                  const next = points[(at + 1) % points.length]!;
                  setPassage(undefined);
                  setOpen(next);
                  goTo(next);
                }}
              >
                {t.points(String(points.length))}
              </Button>
            )}
          </span>
          <Button
            tone="primary"
            onClick={() => {
              setOpen(undefined);
              change({ checking: true });
            }}
          >
            {t.check}
          </Button>
        </div>
      ),
    };
  };
  const { mode, bar } = foot();
  return (
    <Card
      size="small"
      ref={card}
      className="pv-work pv-proposal ui-lined"
      aria-label={t.title}
    >
      <header className="pv-proposal__head">
        <div>
          <h3>{t.heading}</h3>
          <p>{t.customer}</p>
        </div>
        {isWritten && !delivered && !checking && (
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={History} />}
                />
              }
            >
              {t.versions}
            </PopoverTrigger>
            <PopoverContent align="end" className="pv-proposal__versions">
              <VersionList
                label={t.versions}
                versions={now.versions.toReversed().map((version) => ({
                  id: version.id,
                  name: nameOf(version.name),
                  at: version.at,
                  byAgent:
                    version.name.kind === "first" ||
                    version.name.kind === "wish",
                }))}
                shown={shown.id}
                onShow={(id) => {
                  setOpen(undefined);
                  history.look(id);
                }}
                onReturn={history.restore}
              />
            </PopoverContent>
          </Popover>
        )}
      </header>
      <ContentTransition value={checking && !delivered}>
        {checking && !delivered ? (
          <ProposalCheck
            t={t}
            sum={sum}
            launch={date(dateOf("launch", has(draft, "dates")))}
            points={points}
            textOf={(point) => textOf(point, draft)}
            onConfirm={state === "idle" ? history.confirm : undefined}
          />
        ) : (
          <ProposalPaper
            words={words}
            premises={premises}
            history={history}
            locked={isLooking || delivered}
            open={open}
            onOpenChange={setOpen}
            passage={passage}
            onPassage={setPassage}
            settling={settling}
            onTake={take}
          />
        )}
      </ContentTransition>
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!delivered}>
        <ContentTransition value={mode}>{bar}</ContentTransition>
      </CardFooter>
    </Card>
  );
}
