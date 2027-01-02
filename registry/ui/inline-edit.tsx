"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type Ref,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import { drawSelection, followSelection } from "./selection-drawing";
import { useJoinedRef } from "./use-joined-ref";
import "./inline-edit.css";

export interface InlineEditProps {
  /** The id of the field, by which a label of your own finds it. */
  readonly id?: string;
  /** What is edited, for a screen reader. */
  readonly label?: string;
  /** The text it begins with, and goes back to when the edit is cancelled. */
  readonly initial: string;
  /** What stands there while the text is empty. */
  readonly placeholder?: string;
  /** The greatest number of characters it takes. */
  readonly maxLength?: number;
  /** Puts the caret in the field as soon as it is there. */
  readonly focusOnMount?: boolean;
  /** Selects the whole text at the beginning, so that typing replaces it. */
  readonly selectAll?: boolean;
  /** Keeps the text in one line; Enter then saves. */
  readonly singleLine?: boolean;
  /** Saves when the focus leaves the field. */
  readonly saveOnBlur?: boolean;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
  /** Leads to the field in which the text is written. */
  readonly ref?: Ref<HTMLTextAreaElement>;
  /** Called with the new value whenever it changes. */
  readonly onValueChange?: (value: string) => void;
  /** Called with the text when it is saved by Enter or by leaving the field. */
  readonly onSave?: (value: string) => void;
  /** Called when Escape gives the edit up. */
  readonly onCancel?: () => void;
}

// The field paints its own selection behind the text, because a native selection cannot have rounded corners.
// The mirror holds the same text with the same wrapping, so it sets the field's height and says where the lines are.
export function InlineEdit({
  id,
  label,
  initial,
  placeholder,
  maxLength,
  focusOnMount = true,
  selectAll = false,
  singleLine = false,
  saveOnBlur = true,
  className,
  style,
  ref,
  onValueChange,
  onSave,
  onCancel,
}: InlineEditProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLSpanElement>(null);
  const marks = useRef<HTMLSpanElement>(null);
  const painted = useRef<string>(undefined);
  // Saved or left by a key, so the blur that may follow has nothing more to say.
  const settled = useRef(false);
  const kept = useRef(initial);
  const [value, setValue] = useState(initial);

  const hold = useJoinedRef(field, ref);

  // Written straight into the page, so the selection is there in the frame in which it changes.
  const paint = useCallback(() => {
    const element = field.current;
    const text = mirror.current;
    const layer = marks.current;
    if (element === null || text === null || layer === null) return;
    text.scrollLeft = element.scrollLeft;
    const { selectionStart: start, selectionEnd: end } = element;
    const shown = start !== end && element.matches(":focus");
    const key = shown
      ? `${start} ${end} ${text.scrollLeft} ${text.clientWidth} ${element.value}`
      : "";
    if (key === painted.current) return;
    painted.current = key;
    const words = text.firstChild;
    if (!shown || !(words instanceof Text)) {
      drawSelection(layer, undefined);
      return;
    }
    const range = text.ownerDocument.createRange();
    // The mirror may be a step behind the field.
    const { length } = words;
    range.setStart(words, Math.min(start, length));
    range.setEnd(words, Math.min(end, length));
    drawSelection(layer, range);
  }, []);
  const repaint = useCallback(() => {
    painted.current = undefined;
    paint();
  }, [paint]);

  useLayoutEffect(() => {
    const element = field.current;
    if (element === null || !focusOnMount) return;
    element.focus();
    if (selectAll) element.select();
    else element.setSelectionRange(element.value.length, element.value.length);
    repaint();
  }, [focusOnMount, selectAll, repaint]);

  useLayoutEffect(repaint, [repaint, value, singleLine]);

  useEffect(() => {
    const element = field.current;
    const text = mirror.current;
    if (element === null || text === null) return undefined;
    const stop = followSelection(element, paint, repaint);
    const resize = new ResizeObserver(repaint);
    resize.observe(text);
    const events = ["selectionchange", "select", "focus", "blur"] as const;
    for (const event of events) element.addEventListener(event, paint);
    return () => {
      stop();
      resize.disconnect();
      for (const event of events) element.removeEventListener(event, paint);
    };
  }, [paint, repaint]);

  const save = (next: string) => {
    settled.current = true;
    kept.current = next;
    onSave?.(next);
  };

  const handleKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposing(event)) return;
    if (event.key === "Enter") {
      event.preventDefault();
      save(event.currentTarget.value);
    } else if (event.key === "Escape" && onCancel !== undefined) {
      event.preventDefault();
      settled.current = true;
      setValue(kept.current);
      onCancel();
    }
  };

  return (
    <span
      className={classes(
        "ui-inline-edit",
        singleLine && "ui-inline-edit--single",
        className,
      )}
      style={style}
    >
      <span ref={marks} className="ui-inline-edit__marks" aria-hidden />
      <span
        ref={mirror}
        className="ui-inline-edit__mirror ui-typed ui-chrome"
        aria-hidden
      >
        {value || placeholder}
        {/* Keeps the line of an empty text. A space of no width would take half of the last letter in Chrome. */}
        <br />
      </span>
      <textarea
        ref={hold}
        id={id}
        rows={1}
        autoComplete="off"
        className="ui-inline-edit__input"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(event) => {
          const next = event.target.value.replace(/\r?\n/g, " ");
          settled.current = false;
          setValue(next);
          onValueChange?.(next);
        }}
        onScroll={paint}
        onKeyDown={handleKey}
        onFocus={() => {
          settled.current = false;
        }}
        onBlur={(event) => {
          if (saveOnBlur && !settled.current) save(event.currentTarget.value);
        }}
      />
    </span>
  );
}
