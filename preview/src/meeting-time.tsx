import { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import {
  type Attendee,
  AttendeeList,
  type AttendeeState,
} from "../../registry/ui/attendee-list";
import { Availability } from "../../registry/ui/availability";
import { listNames, missingAt } from "../../registry/ui/availability-times";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { still } from "../../registry/ui/glide";
import { Notice } from "../../registry/ui/notice";
import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  formatClock,
  formatDate,
  formatDuration,
  weekdayName,
} from "../../registry/ui/time-format";
import type { TimeRange } from "../../registry/ui/time-slots";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import { JointedText } from "./jointed-text";
import { useTexts } from "./language";
import { meetingFaces } from "./meeting-faces";
import { meetingTexts, type MeetingTexts } from "./meeting-texts";
import {
  type Changes,
  isNightThere,
  peopleOf,
  type PersonId,
  type Proposal,
  proposalsOf,
  weekDays,
  weekFrom,
  weekTo,
} from "./meeting-times";
import "./agent-work.css";
import "./time-work.css";

const minuteMs = 60_000;
const hour = 60;
const half = 30;
const askingMs = 1500;
const afterDoneMs = 900;
const sheetMs = 280;

interface Kept {
  readonly range?: TimeRange | undefined;
  readonly minutes: number;
  readonly taken?: TimeRange | undefined;
}

const lengthOf = ({ start, end }: TimeRange) => (end - start) / minuteMs;

const shortNamesOf = ({
  people,
}: MeetingTexts): Readonly<Record<PersonId, string>> => ({
  me: people.me.short,
  a: people.a.short,
  b: people.b.short,
  c: people.c.short,
  far: people.far.short,
});

// A line may break between the day and the time, and within neither of them.
const writtenRange = ({ start, end }: TimeRange, locale: string) =>
  `${formatDate(start, locale, { weekday: true }).replaceAll(" ", "\u00a0")} ${formatClock(start, locale)}\u2060–\u2060${formatClock(end, locale)}`;

const hourFrom = (start: number): TimeRange => ({
  start,
  end: start + hour * minuteMs,
});

// The calendars come in one after the other, each a sheet over the week.
function useArrived(count: number, isKnown: boolean): number {
  const [arrived, setArrived] = useState(() =>
    isKnown || still() ? count : 0,
  );
  useEffect(() => {
    if (arrived >= count) return undefined;
    const timer = window.setTimeout(() => setArrived(arrived + 1), sheetMs);
    return () => window.clearTimeout(timer);
  }, [arrived, count]);
  return arrived;
}

export function MeetingTime({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(meetingTexts);
  const locale = useUiLocale();
  const isUpdate = work.without?.includes("half") === true;
  const known = kept as Kept | undefined;
  const [begins] = useState<Kept>(() => {
    const start = Number(work.given?.["start"]);
    if (!isUpdate) return { minutes: hour };
    const taken = Number(work.given?.["taken"]);
    return {
      minutes: half,
      range: { start, end: start + half * minuteMs },
      taken: Number.isNaN(taken) ? undefined : hourFrom(taken),
    };
  });
  const now = known ?? begins;
  const { minutes, taken } = now;
  const people = useMemo(() => {
    const changes: Changes = {
      taken,
      leaves:
        isUpdate && begins.range !== undefined
          ? {
              start: begins.range.end,
              end: begins.range.end + half * minuteMs,
            }
          : undefined,
    };
    return peopleOf(shortNamesOf(t), t.offset, changes);
  }, [t, taken, isUpdate, begins]);
  const arrived = useArrived(people.length, known !== undefined || isUpdate);
  const isWhole = arrived >= people.length;
  const proposals = useMemo(
    () => proposalsOf(people, t.offset, minutes),
    [people, t.offset, minutes],
  );
  const range = now.range ?? (isWhole ? proposals[0] : undefined);
  const { state, run } = useFeedback();
  const foot = useRef<HTMLDivElement>(null);
  const missing = range === undefined ? [] : missingAt(people, range);
  const isTaken =
    taken !== undefined &&
    range !== undefined &&
    range.start < taken.end &&
    taken.start < range.end;
  const [next] = proposals;

  const reasonOf = ({ reason, who, start }: Proposal) => {
    const name = who === undefined ? "" : t.people[who].short;
    if (reason === "early")
      return t.early(name, formatClock(start + t.offset * minuteMs, locale));
    return reason === "straight" ? t.straight(name) : t.best;
  };
  const tiles = proposals.map((proposal, index) => (
    <RadioTile
      key={proposal.start}
      value={String(proposal.start)}
      note={formatDate(proposal.start, locale, { weekday: true })}
      reason={reasonOf(proposal)}
      recommended={index === 0 && !isUpdate}
    >
      {`${formatClock(proposal.start, locale)}–${formatClock(proposal.end, locale)}`}
    </RadioTile>
  ));
  const stateOf = (id: PersonId): AttendeeState | undefined => {
    if (range === undefined || !isWhole) return undefined;
    if (id === "far" && isNightThere(range.start, t.offset)) return "night";
    if (!missing.includes(id)) return "free";
    const isAway = people
      .find((person) => person.id === id)
      ?.busy.some(
        ({ start, end, away }) =>
          away === true && start < range.end && range.start < end,
      );
    return isAway === true ? "off" : "busy";
  };
  const attendees: readonly Attendee[] = (["a", "b", "c", "far"] as const).map(
    (id) => {
      const there =
        range === undefined
          ? undefined
          : range.start + (id === "far" ? t.offset * minuteMs : 0);
      return {
        id,
        name: t.people[id].name,
        face: meetingFaces[id],
        place: t.people[id].place,
        time:
          there === undefined
            ? undefined
            : `${weekdayName(new Date(there).getDay(), locale)} ${formatClock(there, locale)}`,
        state: stateOf(id),
      };
    },
  );
  const take = (chosen: TimeRange) =>
    onKeep({ ...now, range: { start: chosen.start, end: chosen.end } });
  const setLength = (length: number) =>
    onKeep({
      ...now,
      minutes: length,
      range:
        range === undefined
          ? undefined
          : { start: range.start, end: range.start + length * minuteMs },
    });

  const press = () =>
    void run(async () => {
      await new Promise((done) => setTimeout(done, askingMs));
      if (range === undefined) return false;
      if (!isUpdate && taken === undefined) {
        onKeep({ ...now, range, taken: hourFrom(range.start) });
        return false;
      }
      window.setTimeout(
        () =>
          onDeliver(isUpdate ? "updated" : "sent", {
            start: String(range.start),
            taken: String(taken?.start ?? Number.NaN),
            when: writtenRange(range, locale),
          }),
        afterDoneMs,
      );
      return true;
    });
  const nameOf = (id: string) => t.people[id as PersonId].short;
  const [before, after] = t.takenNote("\n").split("\n");
  return (
    <Card
      size="small"
      className="pv-work pv-time-work ui-lined"
      aria-label={t.title}
    >
      <div
        className="pv-meeting__head"
        // From the start, for the proposals below it come only with the last calendar.
        data-asking={!delivered || undefined}
      >
        <span className="pv-meeting__subject">{t.subject}</span>
        <SegmentedControl
          label={t.length}
          size="compact"
          value={String(minutes)}
          options={[half, hour].map((length) => ({
            value: String(length),
            label: formatDuration(length * minuteMs, locale),
          }))}
          onValueChange={(value) => setLength(Number(value))}
          disabled={delivered}
        />
      </div>
      <ContentTransition
        value={proposals.map(({ start }) => start).join()}
        loading={!isWhole}
        skeleton={
          <RadioGroup
            className="pv-meeting__coming"
            value={null}
            inert
            aria-hidden
          >
            {tiles}
          </RadioGroup>
        }
      >
        <RadioGroup
          aria-label={t.proposals}
          value={range === undefined ? null : String(range.start)}
          disabled={delivered}
          onValueChange={(value) => {
            const chosen = proposals.find(
              ({ start }) => String(start) === value,
            );
            if (chosen !== undefined) take(chosen);
          }}
        >
          {tiles}
        </RadioGroup>
      </ContentTransition>
      <Availability
        days={weekDays}
        from={weekFrom}
        to={weekTo}
        people={people.map((person, index) => ({
          ...person,
          loading: index >= arrived,
        }))}
        minutes={range === undefined ? minutes : lengthOf(range)}
        value={range}
        onValueChange={delivered ? undefined : take}
        proposals={proposals}
        zone={{ label: t.farShort, offset: t.offset }}
      />
      <AttendeeList people={attendees} className="pv-meeting__people" />
      <p className="pv-time-work__note">
        {missing.length > 0 && !isTaken
          ? t.without(listNames(missing.map(nameOf), locale))
          : isUpdate
            ? t.updateNote
            : t.sendNote}
      </p>
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!delivered}>
        {isTaken && next !== undefined && (
          <Notice
            tone="warning"
            title={t.taken(t.people.b.short)}
            actions={
              <Button
                tone="secondary"
                size="compact"
                onClick={() => {
                  take(next);
                  // The button that was pressed goes with the notice.
                  requestAnimationFrame(() =>
                    foot.current?.querySelector("button")?.focus({
                      preventScroll: true,
                    }),
                  );
                }}
              >
                {t.take(
                  `${weekdayName(new Date(next.start).getDay(), locale)} ${formatClock(next.start, locale)}`,
                )}
              </Button>
            }
          >
            {before}
            <span className="pv-unbroken">{writtenRange(next, locale)}</span>
            {after}
          </Notice>
        )}
        <div ref={foot} className="pv-work__foot">
          <strong className="pv-meeting__when">
            {range === undefined ? "" : writtenRange(range, locale)}
          </strong>
          {delivered ? (
            <span className="pv-work__done">
              <DrawnCheck size={16} />
              {isUpdate ? t.updated : t.sent}
            </span>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={state}
              disabled={range === undefined || isTaken}
              onClick={press}
            >
              <JointedText text={isUpdate ? t.update : t.send} />
            </FeedbackButton>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
