"use client";

import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Avatar, type AvatarFace } from "./avatar";
import { Icon } from "./icon";
import { classes } from "./part";
import { StateSign, type StateTone } from "./state-sign";
import { formatClock, formatDate } from "./time-format";
import { momentOf } from "./time-zone";
import { useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import "./timeline.css";

interface Place {
  readonly isAnswer: boolean;
  // Whether the entries it began with are there; one that comes later grows in its place.
  readonly begun: RefObject<boolean>;
  readonly timeZone?: string | undefined;
}

const TimelineContext = createContext<Place>({
  isAnswer: false,
  begun: { current: false },
});

export interface TimelineProps extends ComponentProps<"ol"> {
  /**
   * Connects timeline markers with a vertical line for sequential events like releases. By default, entries appear
   * standalone, as in a discussion.
   */
  readonly line?: boolean;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
}

// What happened and what somebody said, in the order in which the entries are given.
export function Timeline(props: TimelineProps) {
  return <Entries {...props} />;
}

function Entries({
  line = true,
  isAnswer = false,
  timeZone,
  className,
  children,
  ...rest
}: TimelineProps & { readonly isAnswer?: boolean }) {
  const begun = useRef(false);
  useEffect(() => {
    begun.current = true;
  }, []);
  const place = useMemo(
    () => ({ isAnswer, begun, timeZone }),
    [isAnswer, timeZone],
  );
  return (
    <ol
      role="list"
      data-line={line || undefined}
      {...rest}
      className={classes("ui-timeline", className)}
    >
      <TimelineContext value={place}>{children}</TimelineContext>
    </ol>
  );
}

export interface TimelineItemProps extends Omit<ComponentProps<"li">, "title"> {
  /** The actor's name, whose generated avatar serves as the marker unless overridden. */
  readonly by?: string;
  /** A stable identifier used to pick a consistent avatar illustration; defaults to `by`. */
  readonly byId?: string;
  /** A specific avatar illustration name, overriding the one derived from `byId`. */
  readonly face?: AvatarFace;
  /** The event summary: either a phrase continuing after `by`, or a heading above the body content. */
  readonly title?: ReactNode;
  /** The event timestamp; numeric values format as date and time, while other nodes render as provided. */
  readonly at?: ReactNode;
  /** Content at the end of the title row, such as a badge. */
  readonly trailing?: ReactNode;
  /** Renders a filled status icon as the marker, such as `success` for a resolved item. */
  readonly tone?: StateTone;
  /** An icon used as the marker for non-status events. */
  readonly icon?: LucideIcon;
  /** Custom leading marker replacing the status sign or icon, such as an image `Avatar`. */
  readonly leading?: ReactNode;
  /** Compact action buttons rendered below the body. */
  readonly actions?: ReactNode;
  /** Nested timeline entries replying to this item. */
  readonly replies?: ReactNode;
  /** Overrides the default text for the replies heading. */
  readonly repliesLabel?: string;
}

export function TimelineItem({
  by,
  byId,
  face,
  title,
  at,
  trailing,
  tone,
  icon,
  leading,
  actions,
  replies,
  repliesLabel,
  className,
  children,
  ...rest
}: TimelineItemProps) {
  const { isAnswer, begun, timeZone } = use(TimelineContext);
  const [arrives] = useState(() => begun.current);
  const text = useUiText(
    {
      ja: { replies: "返信一覧" },
      zh: { replies: "回复列表" },
      "zh-Hant": { replies: "回覆列表" },
      ko: { replies: "답변 목록" },
      fr: { replies: "Réponses" },
      en: { replies: "Replies" },
    },
    { replies: repliesLabel },
  );
  const mark =
    leading ??
    (icon !== undefined ? (
      <Icon icon={icon} />
    ) : tone !== undefined ? (
      <StateSign tone={tone} />
    ) : (
      by !== undefined && (
        <Avatar
          name={by}
          identity={byId}
          face={face}
          size={isAnswer ? "tiny" : "small"}
        />
      )
    ));
  // Their name stands beside it.
  const isPerson =
    by !== undefined &&
    (leading !== undefined || (icon === undefined && tone === undefined));
  const isTitle = by === undefined && children !== undefined;
  return (
    <li
      {...rest}
      className={classes("ui-timeline__item", className)}
      data-arrives={arrives || undefined}
    >
      <div className="ui-timeline__mark">
        <span className="ui-timeline__sign" aria-hidden={isPerson || undefined}>
          {mark === false ? <span className="ui-timeline__point" /> : mark}
        </span>
      </div>
      <div className="ui-timeline__body">
        <div className="ui-timeline__head">
          <div className="ui-timeline__words">
            {(by !== undefined || title !== undefined) && (
              <div className="ui-timeline__title">
                {by !== undefined && <strong>{by}</strong>}
                {by !== undefined && title !== undefined && " "}
                {isTitle ? <strong>{title}</strong> : title}
              </div>
            )}
            {at !== undefined && (
              <span className="ui-timeline__time ui-tabular">
                {typeof at === "number" ? <Moment at={at} /> : at}
              </span>
            )}
          </div>
          {trailing !== undefined && (
            <span className="ui-timeline__trailing">{trailing}</span>
          )}
        </div>
        {children !== undefined && (
          <div className="ui-timeline__content">{children}</div>
        )}
        {actions !== undefined && (
          <div className="ui-timeline__actions ui-under-words">{actions}</div>
        )}
        {replies !== undefined && (
          <Entries
            line={false}
            isAnswer
            timeZone={timeZone}
            aria-label={text.replies}
          >
            {replies}
          </Entries>
        )}
      </div>
    </li>
  );
}

function Moment({ at }: { readonly at: number }) {
  const locale = useUiLocale();
  const { timeZone, waits } = useTimeZone(use(TimelineContext).timeZone);
  const yearOf = (epochMs: number) => momentOf(epochMs, timeZone).year;
  const year = yearOf(at) !== yearOf(Date.now());
  return (
    <time
      dateTime={new Date(at).toISOString()}
      className="ui-local-time"
      data-waits={waits}
    >
      {formatDate(at, locale, { year, timeZone })}{" "}
      {formatClock(at, locale, timeZone)}
    </time>
  );
}
