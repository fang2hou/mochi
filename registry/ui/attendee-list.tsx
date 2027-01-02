"use client";

import { Check, Clock, Moon, X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Avatar, type AvatarFace } from "./avatar";
import { Badge } from "./badge";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import "./attendee-list.css";

export type AttendeeState =
  "free" | "busy" | "off" | "night" | "waiting" | "accepted" | "declined";

export interface Attendee {
  readonly id: string;
  readonly name: string;
  readonly src?: string;
  // Without a picture `id` chooses a drawing, unless one is named here.
  readonly face?: AvatarFace;
  // Where the person is, where that is another place than here.
  readonly place?: string;
  // What the clock says there: "Wed 08:00".
  readonly time?: string;
  readonly state?: AttendeeState;
  // What the person has written with the answer.
  readonly note?: ReactNode;
}

export interface AttendeeListProps extends Omit<
  ComponentProps<"ul">,
  "children"
> {
  /** Invited attendees, each with a name and optional location, local time, and RSVP status. */
  readonly people: readonly Attendee[];
  /** Overrides the default text for an available attendee. */
  readonly freeText?: string;
  /** Overrides the default text for an attendee with a scheduling conflict. */
  readonly busyText?: string;
  /** Overrides the default text for times outside working hours. */
  readonly offText?: string;
  /** Overrides the default text for nighttime hours in the attendee's time zone. */
  readonly nightText?: string;
  /** Overrides the default text for an attendee who has not responded. */
  readonly waitingText?: string;
  /** Overrides the default text for an attendee who accepted. */
  readonly acceptedText?: string;
  /** Overrides the default text for an attendee who declined. */
  readonly declinedText?: string;
}

// Who is asked to a meeting: before it is sent, whether the person can and what the clock says there, and after it the
// answers. Who is free stays quiet.
export function AttendeeList({
  people,
  freeText,
  busyText,
  offText,
  nightText,
  waitingText,
  acceptedText,
  declinedText,
  className,
  ...rest
}: AttendeeListProps) {
  const text = useUiText(
    {
      ja: {
        free: "空き",
        busy: "予定あり",
        off: "勤務時間外",
        night: "深夜",
        waiting: "回答待ち",
        accepted: "参加",
        declined: "不参加",
      },
      zh: {
        free: "有空",
        busy: "忙碌",
        off: "非工作时间",
        night: "夜间",
        waiting: "待回复",
        accepted: "参加",
        declined: "不参加",
      },
      "zh-Hant": {
        free: "有空",
        busy: "忙碌",
        off: "非上班時段",
        night: "深夜",
        waiting: "待回覆",
        accepted: "参加",
        declined: "不參加",
      },
      ko: {
        free: "가능",
        busy: "일정 있음",
        off: "근무 시간 외",
        night: "심야",
        waiting: "응답 대기 중",
        accepted: "수락",
        declined: "거절",
      },
      fr: {
        free: "Disponible",
        busy: "Indisponible",
        off: "Hors horaires",
        night: "Nuit",
        waiting: "En attente",
        accepted: "Accepté",
        declined: "Décliné",
      },
      en: {
        free: "Free",
        busy: "Busy",
        off: "Off hours",
        night: "Night",
        waiting: "Pending",
        accepted: "Accepted",
        declined: "Declined",
      },
    },
    {
      free: freeText,
      busy: busyText,
      off: offText,
      night: nightText,
      waiting: waitingText,
      accepted: acceptedText,
      declined: declinedText,
    },
  );
  const signOf = (state: AttendeeState) => {
    if (state === "busy" || state === "off" || state === "night")
      return (
        <Badge
          tone="warning"
          size="row"
          leading={state === "night" && <Icon icon={Moon} size={14} />}
        >
          {text[state]}
        </Badge>
      );
    return (
      <span className="ui-attendee-list__sign">
        {state === "accepted" ? (
          <DrawnCheck size={16} />
        ) : (
          <Icon
            icon={state === "free" ? Check : state === "waiting" ? Clock : X}
          />
        )}
        {text[state]}
      </span>
    );
  };
  return (
    <ul {...rest} className={classes("ui-attendee-list", className)}>
      {people.map(({ id, name, src, face, place, time, state, note }) => (
        <li key={id} className="ui-attendee-list__person" data-state={state}>
          <Avatar
            name={name}
            identity={id}
            face={face}
            src={src}
            size="compact"
            aria-hidden
          />
          <span className="ui-attendee-list__lines ui-ink-box">
            <span className="ui-attendee-list__name">{name}</span>
            {(note !== undefined ||
              place !== undefined ||
              time !== undefined) && (
              <span className="ui-attendee-list__note">
                {note ?? (
                  <>
                    {place}{" "}
                    {time !== undefined && (
                      <TextMorph
                        className="ui-attendee-list__time ui-tabular"
                        text={time}
                      />
                    )}
                  </>
                )}
              </span>
            )}
          </span>{" "}
          {state !== undefined && (
            <span key={state} className="ui-attendee-list__state" role="status">
              {signOf(state)}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
