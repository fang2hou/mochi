"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { classes, type PartProps, usePart } from "./part";
import { useJoinedRef } from "./use-joined-ref";

// Narrower than this the line below the title counts too, as the text of a notice does.
const narrowLine = 440;

const titles = ".ui-card__title, .ui-card__title-row";

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

function widthsOf(elements: readonly Element[]): readonly number[] {
  for (const element of elements) element.setAttribute("data-measuring", "");
  const widths = elements.map((element) =>
    lengthOf(getComputedStyle(element).width),
  );
  for (const element of elements) element.removeAttribute("data-measuring");
  return widths;
}

// Whether the buttons would press the title into more lines. Undefined while the card lies under another page.
function isTight(header: Element, actions: Element): boolean | undefined {
  const { width, columnGap } = getComputedStyle(header);
  const line = lengthOf(width);
  if (line === 0) return undefined;
  // Icons alone take so little that a long title rather wraps beside them.
  if (actions.textContent.trim() === "") return false;
  const words = [...header.children].filter(
    (child) =>
      child !== actions && (line < narrowLine || child.matches(titles)),
  );
  const [buttons = 0, ...texts] = widthsOf([actions, ...words]);
  return Math.max(0, ...texts) + lengthOf(columnGap) + buttons > line + 0.5;
}

const insideOf = (actions: Element) => [
  ...actions.querySelectorAll<HTMLElement>("*"),
];

// At the end of the header, and as the last row of the card where the title has no room beside them. They move in the
// document too, so the keyboard and a screen reader meet them where they are seen.
export function CardActions({ ref, ...rest }: PartProps<"div">) {
  const own = useRef<HTMLDivElement>(null);
  const header = useRef<Element>(null);
  const focused = useRef(-1);
  const [card, setCard] = useState<Element | null>(null);

  // Other words in the title or on a button may change no box, so new content is measured too.
  useLayoutEffect(() => {
    const actions = own.current;
    if (actions === null) return undefined;
    if (card === null)
      header.current = actions.closest(
        ".ui-card__header:has(> .ui-card__actions)",
      );
    const head = header.current;
    const around = head?.closest(".ui-card") ?? null;
    if (head === null || around === null) return undefined;
    insideOf(actions)[focused.current]?.focus({ preventScroll: true });
    focused.current = -1;
    const place = () => {
      const tight = isTight(head, actions);
      if (tight === undefined || tight === (card !== null)) return;
      const { activeElement } = actions.ownerDocument;
      focused.current = insideOf(actions).findIndex(
        (each) => each === activeElement,
      );
      setCard(tight ? around : null);
    };
    place();
    const sizes = new ResizeObserver(place);
    sizes.observe(head);
    sizes.observe(actions);
    return () => sizes.disconnect();
  }, [card, rest.children]);

  const actions = usePart(
    "div",
    classes("ui-card__actions", card !== null && "ui-button-row"),
    {
      ...rest,
      ref: useJoinedRef(own, ref),
    } as PartProps<"div">,
  );
  return card === null ? actions : createPortal(actions, card);
}
