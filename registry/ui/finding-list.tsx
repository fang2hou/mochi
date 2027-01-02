"use client";

import { Play } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import "./finding-list.css";

export interface Finding {
  readonly id: string;
  // What kind of thing it is, in a word: a wish, a limit, an open question.
  readonly kind?: string;
  readonly text: ReactNode;
  // Where it stands: a page, a row, a minute.
  readonly place?: string;
  // The place is a moment one can play.
  readonly plays?: boolean;
  // Still open, so it stands out among the others.
  readonly open?: boolean;
}

export interface FindingListProps extends Omit<
  ComponentProps<"ul">,
  "children" | "onSelect"
> {
  /** The accessible name describing the list of findings. */
  readonly label: string;
  /** The findings to display, each with its `id`, text, and source location. */
  readonly findings: readonly Finding[];
  /** The ID of the finding whose source location is currently shown. */
  readonly current?: string;
  /** Called with the clicked finding's ID to reveal its location. Omit it to render items as non-interactive rows. */
  readonly onSelect?: (id: string) => void;
}

// What an agent has taken from a document or a recording, a fact in each line, and each leads to its place there. Add
// them as they are found.
export function FindingList({
  label,
  findings,
  current,
  onSelect,
  className,
  ...rest
}: FindingListProps) {
  const hasKinds = findings.some(({ kind }) => kind !== undefined);
  return (
    <ul
      aria-label={label}
      {...rest}
      className={classes("ui-finding-list", className)}
      data-kinds={hasKinds || undefined}
    >
      {findings.map(({ id, kind, text, place, plays, open }) => {
        const content = (
          <>
            {hasKinds && <span className="ui-finding-list__kind">{kind}</span>}{" "}
            <span className="ui-finding-list__text">{text}</span>{" "}
            {place !== undefined && (
              <span className="ui-finding-list__place ui-tabular">
                {plays && <Icon icon={Play} size={12} />}
                {place}
              </span>
            )}
          </>
        );
        return (
          <li key={id} className="ui-finding-list__item">
            {onSelect === undefined ? (
              <div className="ui-finding-list__row">{content}</div>
            ) : (
              <button
                type="button"
                className="ui-finding-list__row ui-touch ui-neighbour ui-hover-fade"
                aria-pressed={id === current}
                data-open={open || undefined}
                onClick={() => onSelect(id)}
              >
                {content}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
