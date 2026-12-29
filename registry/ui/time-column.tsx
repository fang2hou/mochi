"use client";

import {
  type FocusEventHandler,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { movedIndex } from "./time-slots";
import "./time-column.css";

export interface TimeSlotOption {
  readonly value: number;
  readonly label: string;
  readonly spoken: string;
  // Follows the time, such as the day it falls on when that is another one.
  readonly note?: string | undefined;
  readonly detail?: string;
  // It stays in view and cannot be chosen.
  readonly isTaken?: boolean;
}

export interface TimeColumnProps {
  // Stands over the times; without it `label` alone names them.
  readonly name?: string;
  // Stands in the place of the name, such as what one types the time into.
  readonly heading?: ReactNode;
  // Of two columns the one a time is chosen in now; its name is in strong ink and the other one quiet.
  readonly isAsked?: boolean;
  readonly label: string;
  readonly className?: string;
  readonly isInvalid?: boolean;
  readonly isRequired?: boolean;
  readonly disabled?: boolean;
  // The one time the Tab key reaches.
  readonly slotRef?: Ref<HTMLDivElement> | undefined;
  readonly slots: readonly TimeSlotOption[];
  readonly selected: number | undefined;
  readonly anchor: number;
  readonly onSelect: (value: number) => void;
  readonly onFocus?: FocusEventHandler;
  // A digit pressed on a time, before it is written anywhere.
  readonly onDigit?: () => void;
}

export function TimeColumn({
  name,
  heading,
  isAsked,
  label,
  className,
  isInvalid = false,
  isRequired = false,
  disabled = false,
  slotRef,
  slots,
  selected,
  anchor,
  onSelect,
  onFocus,
  onDigit,
}: TimeColumnProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const revealed = useRef(false);
  const anchorIndex = Math.max(
    0,
    slots.findIndex((slot) => slot.value === anchor),
  );
  const [active, setActive] = useState(anchorIndex);
  const [received, setReceived] = useState(anchor);
  if (anchor !== received) {
    setReceived(anchor);
    setActive(anchorIndex);
  }
  const focusIndex = Math.min(active, slots.length - 1);

  useLayoutEffect(() => {
    const view = viewport.current;
    const option = optionAt(view, anchorIndex);
    if (view === null || option === null) return;
    reveal(view, option, revealed.current ? "nearest" : "center");
    revealed.current = true;
  }, [anchorIndex]);

  const showBar = () => viewport.current?.removeAttribute("data-placed");
  const pick = ({ value, isTaken = false }: TimeSlotOption) => {
    if (!isTaken) onSelect(value);
  };
  const keyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const slot = slots[focusIndex];
    if ((event.key === "Enter" || event.key === " ") && slot !== undefined) {
      event.preventDefault();
      pick(slot);
      return;
    }
    if (/^\d$/.test(event.key) && !event.metaKey && !event.ctrlKey) {
      onDigit?.();
      return;
    }
    const next = movedIndex(event.key, focusIndex, slots.length);
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    const view = viewport.current;
    const option = optionAt(view, next);
    if (view === null || option === null) return;
    option.focus({ preventScroll: true });
    reveal(view, option, "nearest");
  };

  return (
    <div className={classes("ui-time-column", className)} onFocus={onFocus}>
      {heading ||
        (name !== undefined && (
          <span
            className="ui-time-column__name"
            data-asked={isAsked}
            aria-hidden
          >
            {name}
          </span>
        ))}
      <ScrollArea
        className="ui-time-column__scroll"
        viewportRef={viewport}
        viewportClassName="ui-time-column__list"
        viewportProps={{
          role: "listbox",
          "aria-label": label,
          "aria-invalid": isInvalid || undefined,
          "aria-required": isRequired || undefined,
          "aria-disabled": disabled || undefined,
          onKeyDown: keyDown,
          onWheel: showBar,
          onTouchMove: showBar,
        }}
      >
        {slots.map((slot, index) => (
          <div
            key={slot.value}
            ref={index === focusIndex ? slotRef : undefined}
            role="option"
            data-index={index}
            aria-label={slot.spoken}
            aria-selected={slot.value === selected}
            aria-disabled={disabled || slot.isTaken || undefined}
            tabIndex={!disabled && index === focusIndex ? 0 : -1}
            className="ui-time-column__slot ui-hover-fade ui-tabular ui-touch ui-neighbour"
            onClick={() => {
              if (disabled) return;
              setActive(index);
              pick(slot);
            }}
            onFocus={() => setActive(index)}
          >
            <span>{slot.label}</span>
            {slot.note !== undefined && (
              <span className="ui-time-column__detail">{slot.note}</span>
            )}
            {slot.detail !== undefined && (
              <span className="ui-time-column__detail">{slot.detail}</span>
            )}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}

function optionAt(view: HTMLElement | null, index: number) {
  return view?.querySelector<HTMLElement>(`[data-index="${index}"]`) ?? null;
}

function reveal(
  view: HTMLElement,
  option: HTMLElement,
  mode: "center" | "nearest",
): void {
  const next = option.nextElementSibling ?? option.previousElementSibling;
  const row =
    next instanceof HTMLElement
      ? Math.abs(next.offsetTop - option.offsetTop)
      : option.offsetHeight;
  const { offsetTop: top, offsetHeight: height } = option;
  // The list was put there and not scrolled, so its bar does not show.
  view.toggleAttribute("data-placed", true);
  // Whole rows, so that the rows of two columns stand on the same lines.
  if (mode === "center") {
    view.scrollTop =
      Math.round((top - (view.clientHeight - height) / 2) / row) * row;
    return;
  }
  // One row more is in view on either side, for the fades lie there.
  const last = top + height + row - view.clientHeight;
  if (top - row < view.scrollTop) view.scrollTop = top - row;
  else if (last > view.scrollTop) view.scrollTop = Math.ceil(last / row) * row;
}
