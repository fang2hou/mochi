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
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { classes } from "./part";
import { StateSign, type StateTone } from "./state-sign";
import { formatClock, formatDate } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import "./timeline.css";

interface Place {
  readonly isAnswer: boolean;
  // Whether the entries it began with are there; one that comes later grows in its place.
  readonly begun: RefObject<boolean>;
}

const TimelineContext = createContext<Place>({
  isAnswer: false,
  begun: { current: false },
});

export interface TimelineProps extends ComponentProps<"ol"> {
  // Joins the marks: one thing after another, such as releases or the history of a record. Off for a talk, where each
  // entry stands for itself.
  readonly line?: boolean;
}

// What happened and what somebody said, in the order in which the entries are given.
export function Timeline(props: TimelineProps) {
  return <Entries {...props} />;
}

function Entries({
  line = true,
  isAnswer = false,
  className,
  children,
  ...rest
}: TimelineProps & { readonly isAnswer?: boolean }) {
  const begun = useRef(false);
  useEffect(() => {
    begun.current = true;
  }, []);
  const place = useMemo(() => ({ isAnswer, begun }), [isAnswer]);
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
  // Who said or did it. Their avatar is the mark, unless there is another one.
  readonly by?: string;
  // What happened: a sentence that goes on after `by`, or alone the title of the text below it.
  readonly title?: ReactNode;
  // When. A number is written as day and time; anything else, such as a `DateLabel`, stands there as it is.
  readonly at?: ReactNode;
  // At the end of the line, such as a badge.
  readonly trailing?: ReactNode;
  // The filled sign of a state, such as `success` for what is solved.
  readonly tone?: StateTone;
  readonly icon?: LucideIcon;
  // Instead of a sign or an icon, such as an `Avatar` with a picture.
  readonly leading?: ReactNode;
  // Compact buttons below the text.
  readonly actions?: ReactNode;
  // Further entries that answer this one.
  readonly replies?: ReactNode;
  readonly repliesLabel?: string;
}

export function TimelineItem({
  by,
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
  const { isAnswer, begun } = use(TimelineContext);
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
        <Avatar name={by} size={isAnswer ? "tiny" : "small"} aria-hidden />
      )
    ));
  const isTitle = by === undefined && children !== undefined;
  return (
    <li
      {...rest}
      className={classes("ui-timeline__item", className)}
      data-arrives={arrives || undefined}
    >
      <div className="ui-timeline__mark">
        <span className="ui-timeline__sign">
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
          <Entries line={false} isAnswer aria-label={text.replies}>
            {replies}
          </Entries>
        )}
      </div>
    </li>
  );
}

function Moment({ at }: { readonly at: number }) {
  const locale = useUiLocale();
  const date = new Date(at);
  const year = date.getFullYear() !== new Date().getFullYear();
  return (
    <time dateTime={date.toISOString()}>
      {formatDate(at, locale, { year })} {formatClock(at, locale)}
    </time>
  );
}
