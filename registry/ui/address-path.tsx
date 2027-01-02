"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
  useLayoutEffect,
  useRef,
} from "react";
import type { AddressPath as Path } from "./address";
import { flyTo, letGo, type PiecePlaces, placesOf } from "./address-movement";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiLocale } from "./ui-text";
import type { AddressArrival } from "./use-address";
import "./address-path.css";

const changing: ByLanguage<(name: string) => string> = {
  ja: (name) => `${name}を変更`,
  zh: (name) => `更改${name}`,
  "zh-Hant": (name) => `變更${name}`,
  ko: (name) => `${name} 변경`,
  fr: (name) => `Modifier ${name}`,
  en: (name) => `Change ${name}`,
};

export interface AddressPathProps {
  /** The selected administrative places in order from largest to smallest. */
  readonly path: Path;
  /** The BCP 47 language tag for place names, such as `ja`. */
  readonly language: string;
  /**
   * The number of selected places preceding the active level; any deeper selections are replaced on the next choice.
   */
  readonly current?: number;
  /** Newly added path segments and the screen position of the last pressed option for entrance animation. */
  readonly arrival?: AddressArrival;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Makes the last segment reachable via Tab when no further place options are focusable. */
  readonly isStop?: boolean;
  /** Called with the index of a pressed segment to return to that administrative level. */
  readonly onPiece: (index: number) => void;
  /** Called when keyboard navigation exits the segments so focus can return to the text input. */
  readonly onLeave: () => void;
}

const piecesIn = (row: HTMLElement) => [
  ...row.querySelectorAll<HTMLElement>(
    ".ui-address-path__piece:not(.ui-address-path__gone)",
  ),
];

function usePieceMovements(
  row: RefObject<HTMLElement | null>,
  { path, arrival }: AddressPathProps,
) {
  const seen = useRef<PiecePlaces>(new Map());
  const shown = useRef(arrival);
  useLayoutEffect(() => {
    if (row.current === null) return;
    const pieces = piecesIn(row.current);
    const places = placesOf(pieces);
    letGo(
      row.current,
      new Map([...seen.current].filter(([piece]) => !piece.isConnected)),
    );
    seen.current = places;
    if (arrival === undefined || arrival === shown.current) return;
    shown.current = arrival;
    const last = pieces.at(-1);
    if (arrival.pressed !== undefined && last !== undefined)
      flyTo(last, arrival.pressed);
  }, [row, path, arrival]);
}

// What is known of an address, as a row of names that go back to their level.
export function AddressPath(props: AddressPathProps) {
  const {
    path,
    language,
    current = path.length,
    arrival,
    disabled = false,
    isStop = false,
    onPiece,
    onLeave,
  } = props;
  const change = textIn(changing, useUiLocale());
  const row = useRef<HTMLSpanElement>(null);
  usePieceMovements(row, props);

  const move = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step =
      event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (step === 0) return;
    event.preventDefault();
    const pieces = row.current === null ? [] : piecesIn(row.current);
    const next = pieces.indexOf(event.currentTarget) + step;
    if (next === pieces.length) onLeave();
    else pieces[Math.max(next, 0)]?.focus();
  };
  const shared = {
    type: "button" as const,
    disabled,
    onKeyDown: move,
  };
  return (
    <span ref={row} className="ui-address-path">
      {path.map(({ name }, index) => {
        const turn = arrival === undefined ? -1 : index - arrival.from;
        const flies =
          arrival?.pressed !== undefined && index === path.length - 1;
        return (
          <button
            {...shared}
            tabIndex={isStop && index === path.length - 1 ? 0 : -1}
            key={`${index} ${name}`}
            lang={language}
            className={classes(
              `ui-address-path__piece ui-hover-fade ${pressClass}`,
              turn >= 0 && !flies && "ui-address-path__piece--new",
            )}
            style={{ "--turn": Math.max(turn, 0) } as CSSProperties}
            aria-label={change(name)}
            data-current={index === current || undefined}
            data-later={index > current || undefined}
            onClick={() => onPiece(index)}
          >
            {name}
          </button>
        );
      })}
    </span>
  );
}
