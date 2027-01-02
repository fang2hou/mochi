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
  /** The input ID so an external label can reference it. */
  readonly id?: string;
  /** The accessible name describing what is being edited. */
  readonly label?: string;
  /** The starting text, which is also restored if editing is canceled. */
  readonly initial: string;
  /** Placeholder text shown while the input is empty. */
  readonly placeholder?: string;
  /** The maximum allowed character count. */
  readonly maxLength?: number;
  /** Focuses the input automatically when mounted. */
  readonly focusOnMount?: boolean;
  /** Selects all text on focus so typing replaces it immediately. */
  readonly selectAll?: boolean;
  /** Restricts input to a single line and saves on Enter. */
  readonly singleLine?: boolean;
  /** Saves automatically when focus leaves the field. */
  readonly saveOnBlur?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
  /** Ref to the underlying textarea element. */
  readonly ref?: Ref<HTMLTextAreaElement>;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (value: string) => void;
  /** Called with the updated text when saved via Enter or blur. */
  readonly onSave?: (value: string) => void;
  /** Called when editing is canceled with Escape. */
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
