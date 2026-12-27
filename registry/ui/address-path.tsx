"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
  useLayoutEffect,
  useRef,
} from "react";
import type { AddressPath as Path } from "./address";
import {
  flyTo,
  letGo,
  makeRoom,
  type PiecePlaces,
  placesOf,
} from "./address-movement";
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
  readonly path: Path;
  readonly postalCode: string;
  readonly language: string;
  // The piece whose level is open; those after it would be given up.
  readonly current?: number;
  readonly arrival?: AddressArrival;
  readonly disabled?: boolean;
  readonly onPiece: (index: number) => void;
  readonly onPostalCode: () => void;
  // The caret goes back into the field.
  readonly onLeave: () => void;
}

const piecesIn = (row: HTMLElement) => [
  ...row.querySelectorAll<HTMLElement>(
    ".ui-address-path__piece:not(.ui-address-path__gone)",
  ),
];

function usePieceMovements(
  row: RefObject<HTMLElement | null>,
  { path, postalCode, arrival }: AddressPathProps,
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
    makeRoom(seen.current, places);
    seen.current = places;
    if (arrival === undefined || arrival === shown.current) return;
    shown.current = arrival;
    const last = pieces.at(-1);
    if (arrival.pressed !== undefined && last !== undefined)
      flyTo(last, arrival.pressed);
  }, [row, path, postalCode, arrival]);
}

// What is known of an address, as a row of names that go back to their level.
export function AddressPath(props: AddressPathProps) {
  const {
    path,
    postalCode,
    language,
    current = path.length,
    arrival,
    disabled = false,
    onPiece,
    onPostalCode,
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
    tabIndex: -1,
    disabled,
    onKeyDown: move,
  };
  return (
    <span ref={row} className="ui-address-path">
      {postalCode !== "" && (
        <button
          {...shared}
          className={`ui-address-path__piece ui-address-path__piece--code ui-hover-fade ui-tabular ${pressClass}`}
          aria-label={change(postalCode)}
          onClick={onPostalCode}
        >
          {postalCode}
        </button>
      )}
      {path.map(({ name }, index) => {
        const turn = arrival === undefined ? -1 : index - arrival.from;
        const flies =
          arrival?.pressed !== undefined && index === path.length - 1;
        return (
          <button
            {...shared}
            key={`${index} ${name}`}
            lang={language}
            className={classes(
              "ui-address-path__piece",
              turn >= 0 && !flies && "ui-address-path__piece--new",
              "ui-hover-fade",
              pressClass,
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
