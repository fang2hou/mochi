"use client";

import { type RefObject, useEffect, useLayoutEffect, useRef } from "react";
import { drawSelection, followSelection } from "./selection-drawing";
import { watchSize } from "./together";
import "./round-selection.css";

// The part of the page's selection that lies in the text.
function selectedIn(text: HTMLElement): Range | undefined {
  const selection = text.ownerDocument.getSelection();
  if (selection === null || selection.rangeCount === 0) return undefined;
  const range = selection.getRangeAt(0);
  if (range.collapsed || !range.intersectsNode(text)) return undefined;
  const own = range.cloneRange();
  if (!text.contains(range.startContainer)) own.setStart(text, 0);
  if (!text.contains(range.endContainer))
    own.setEnd(text, text.childNodes.length);
  return own;
}

const isSame = (one?: Range, other?: Range) =>
  one === other ||
  (one !== undefined &&
    other !== undefined &&
    one.startContainer === other.startContainer &&
    one.startOffset === other.startOffset &&
    one.endContainer === other.endContainer &&
    one.endOffset === other.endOffset);

const keptName = "ui-round-selection";

// The letters of what is kept, which the browser no longer paints as selected.
function keepLetters(range: Range): () => void {
  if (typeof Highlight === "undefined") return () => undefined;
  const kept = CSS.highlights.get(keptName) ?? new Highlight();
  CSS.highlights.set(keptName, kept);
  kept.add(range);
  return () => kept.delete(range);
}

export interface RoundSelectionOptions {
  // For as long as something is open that belongs to what is selected: it stays shown when the focus goes there, with
  // which Safari drops the selection, and a field in any browser.
  readonly held?: boolean;
}

// Gives what is selected in a text the round corners it has in a field that is edited in place.
export function useRoundSelection(
  text: RefObject<HTMLElement | null>,
  { held = false }: RoundSelectionOptions = {},
): void {
  const isHeld = useRef(held);
  const repaint = useRef<() => void>(undefined);
  useLayoutEffect(() => {
    isHeld.current = held;
    repaint.current?.();
  }, [held]);
  useEffect(() => {
    const element = text.current;
    if (element === null) return undefined;
    const layer = element.ownerDocument.createElement("span");
    layer.className = "ui-round-selection";
    layer.setAttribute("aria-hidden", "true");
    element.dataset.roundSelection = "";
    let shown: Range | undefined;
    let letGo: (() => void) | undefined;
    const draw = () => {
      // A new text takes everything else out of its element, so the layer comes back with the next selection.
      if (shown === undefined) layer.remove();
      else if (layer.parentNode !== element) element.append(layer);
      drawSelection(layer, shown);
    };
    const paint = () => {
      const next = selectedIn(element);
      const isElsewhere =
        next === undefined &&
        !element.contains(
          element.ownerDocument.getSelection()?.anchorNode ?? null,
        );
      if (isHeld.current && isElsewhere && shown !== undefined) {
        letGo ??= keepLetters(shown);
        return;
      }
      letGo?.();
      letGo = undefined;
      if (isSame(shown, next)) return;
      shown = next;
      draw();
    };
    const measure = () => {
      if (shown !== undefined) draw();
    };
    const size = watchSize(() => () => {
      measure();
      return undefined;
    });
    size.observe(element);
    const stop = followSelection(element.ownerDocument, paint, measure);
    repaint.current = paint;
    paint();
    return () => {
      repaint.current = undefined;
      letGo?.();
      stop();
      size.disconnect();
      layer.remove();
      delete element.dataset.roundSelection;
    };
  }, [text]);
}
