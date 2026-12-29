"use client";

import {
  type KeyboardEvent,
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
  readonly detail?: string;
  // It stays in view and cannot be chosen.
  readonly isTaken?: boolean;
}

export interface TimeColumnProps {
  // Stands over the times; without it `label` alone names them.
  readonly name?: string;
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
}

export function TimeColumn({
  name,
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
    <div className={classes("ui-time-column", className)}>
      {name !== undefined && (
        <span className="ui-time-column__name" aria-hidden>
          {name}
        </span>
      )}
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
  const top = option.offsetTop;
  const bottom = top + option.offsetHeight;
  if (mode === "center") {
    view.scrollTop = top - (view.clientHeight - option.offsetHeight) / 2;
    return;
  }
  if (top < view.scrollTop) view.scrollTop = top;
  else if (bottom > view.scrollTop + view.clientHeight)
    view.scrollTop = bottom - view.clientHeight;
}
