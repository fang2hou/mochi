"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { ClipboardPaste } from "lucide-react";
import {
  type ClipboardEvent,
  type ComponentProps,
  type CSSProperties,
  Fragment,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { IconButton } from "./button";
import {
  type CodeCharacters,
  codeGroups,
  codeOf,
  pasteCode,
  placeUnder,
  wholeCodeOf,
} from "./code-text";
import { DrawnCheck, type Feedback } from "./feedback";
import { still } from "./glide";
import { Icon } from "./icon";
import { isComposing } from "./is-composing";
import { noLogin } from "./no-login";
import { classes } from "./part";
import { Spinner } from "./spinner";
import { successGlow } from "./success-glow";
import { type UiTexts, useUiText } from "./ui-text";
import { useTextReset, writeInto } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./rest-unseen";
import "./code-input.css";

const texts: UiTexts<"label" | "working" | "done" | "paste"> = {
  ja: {
    label: "認証コード",
    working: "確認中",
    done: "確認済み",
    paste: "認証コードを貼り付け",
  },
  zh: {
    label: "验证码",
    working: "验证中",
    done: "已验证",
    paste: "粘贴验证码",
  },
  "zh-Hant": {
    label: "驗證碼",
    working: "驗證中",
    done: "已驗證",
    paste: "貼上驗證碼",
  },
  ko: {
    label: "인증번호",
    working: "확인 중",
    done: "확인됨",
    paste: "인증번호 붙여넣기",
  },
  fr: {
    label: "Code de vérification",
    working: "Vérification",
    done: "Confirmé",
    paste: "Coller le code",
  },
  en: {
    label: "Verification code",
    working: "Checking",
    done: "Confirmed",
    paste: "Paste code",
  },
};

export interface CodeInputProps extends Omit<
  ComponentProps<typeof BaseInput>,
  "value" | "defaultValue" | "onValueChange" | "className" | "style" | "type"
> {
  /** How many characters the code has. */
  readonly length?: number;
  /** How many characters stand together, such as `[3, 3]`. */
  readonly groups?: readonly number[];
  /** The value, where the app keeps it. Change it in `onValueChange`. */
  readonly value?: string;
  /** The value it begins with; from then on it keeps it itself. */
  readonly defaultValue?: string;
  /** Called with the new value whenever it changes. */
  readonly onValueChange?: (value: string) => void;
  /** Called with the whole code once its last character is there. */
  readonly onValueComplete?: (value: string) => void;
  /** Which characters are taken: digits (`numeric`), letters (`alpha`) or both. */
  readonly validationType?: CodeCharacters;
  // A code out of a message is in no password manager, so they stay away (`no-login`). One that an authenticator makes
  // may come from there: they are welcome, and behind the boxes is room for their sign.
  /**
   * Where the code comes from. Password managers stay away from one out of a `message` and may fill in one from an
   * `authenticator`.
   */
  readonly source?: "message" | "authenticator";
  // A button behind the boxes that pastes a copied code. It stands where a manager puts its sign, so none offers itself,
  // whatever the source.
  /** Shows a button behind the boxes that pastes a copied code, whatever the `source`. */
  readonly pasteButton?: boolean;
  /** Where the boxes stand in their place. Without it they follow the `align` of the `Field` around them. */
  readonly align?: "start" | "center";
  // Shows dots, for a code one keeps. They are drawn: a field of the type `password` would call a password manager.
  /** Shows dots instead of the characters, for a code one keeps. */
  readonly mask?: boolean;
  /** Says that the code was wrong and selects all of it, so the next character begins a new one. */
  readonly invalid?: boolean;
  /** Shows that the code is being checked (`working`) and that it was right (`done`). */
  readonly feedback?: Feedback;
  /** Its name for a screen reader, in place of the built-in one. */
  readonly label?: string;
  /** Your own words for the state while the code is checked. */
  readonly workingLabel?: string;
  /** Your own words for the state once the code was right. */
  readonly doneLabel?: string;
  /** Your own words for the button that pastes the code. */
  readonly pasteLabel?: string;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
}

interface Marked {
  readonly start: number;
  readonly end: number;
}

// One box after the other turns over, and before the last one lies the check is drawn. `code-input.css` has the lengths.
const stepMs = (length: number) => (length > 6 ? 40 : 45);
const sealedMs = (length: number) => (length - 1) * stepMs(length) + 590;
const crossFadeMs = 200;

const check = <DrawnCheck />;

// A manager looks for a name that stays the same.
const fromManager = { name: "one-time-code", "data-form-type": "otp" } as const;

const never = () => () => undefined;
const canRead = () => typeof navigator.clipboard?.readText === "function";
const cannotRead = () => false;

// Nothing to paste: the button shakes its head.
const shakeHead = (button: HTMLElement) =>
  button.animate(
    still()
      ? { opacity: [1, 0.4, 1] }
      : { translate: ["0", "-3px", "3px", "-1px", "0"] },
    { duration: 320, easing: "ease-out" },
  );

// One real field lies over cells that only draw what is in it, so paste, autofill, keyboards and screen readers find
// what they know.
export function CodeInput({
  length = 6,
  groups,
  value,
  defaultValue = "",
  onValueChange,
  onValueComplete,
  validationType = "numeric",
  source = "message",
  pasteButton = false,
  align,
  mask = false,
  invalid = false,
  feedback,
  label,
  workingLabel,
  doneLabel,
  pasteLabel,
  disabled,
  readOnly,
  className,
  style,
  onInput,
  onKeyDown,
  onFocus,
  onBlur,
  ref,
  ...rest
}: CodeInputProps) {
  const text = useUiText(texts, {
    label,
    working: workingLabel,
    done: doneLabel,
    paste: pasteLabel,
  });
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const [draft, setDraft] = useState<string>();
  const [isFocused, setIsFocused] = useState(false);
  const [marked, setMarked] = useState<Marked>({ start: 0, end: 0 });
  const [moved, setMoved] = useState<{ readonly to: number }>();
  const [newFrom, setNewFrom] = useState(0);
  const isTyped = useRef(false);
  const code = codeOf(value ?? own, validationType, length);
  useTextReset(field, code);
  const shown =
    draft === undefined ? code : codeOf(draft, validationType, length);
  const isFromManager = source === "authenticator";
  const mayRead = useSyncExternalStore(never, canRead, cannotRead);
  const isDone = feedback === "done";
  // A code that is changed afterwards is no longer the one that was right.
  const [right, setRight] = useState(isDone ? code : undefined);
  if (isDone ? right === undefined : right !== undefined)
    setRight(isDone ? code : undefined);
  const isSealed = isDone && (right === undefined || right === code);
  const isBusy = feedback === "working" || isSealed;

  // The caret of a code lies on a character and not before it: what one types takes its place.
  const moveTo = useCallback(
    (index: number) => {
      const input = field.current;
      if (input === null) return;
      const count = input.value.length;
      const at = Math.max(0, Math.min(index, count, length - 1));
      input.setSelectionRange(at, Math.min(at + 1, count));
      setMarked({ start: at, end: Math.min(at + 1, count) });
    },
    [length],
  );

  useLayoutEffect(() => {
    if (moved !== undefined) moveTo(moved.to);
  }, [moved, moveTo]);

  useEffect(() => {
    if (!isFocused) return undefined;
    const follow = () => {
      const input = field.current;
      if (input === null || document.activeElement !== input) return;
      const start = input.selectionStart ?? 0;
      const end = input.selectionEnd ?? start;
      if (start === end && start < input.value.length) moveTo(start);
      else setMarked({ start: Math.min(start, length - 1), end });
    };
    document.addEventListener("selectionchange", follow);
    return () => document.removeEventListener("selectionchange", follow);
  }, [isFocused, length, moveTo]);

  useEffect(() => {
    if (invalid && isFocused) field.current?.select();
  }, [invalid, isFocused]);

  const seal = useRef<HTMLSpanElement>(null);
  const wasSealed = useRef(isSealed);
  useEffect(() => {
    if (wasSealed.current !== isSealed && still())
      seal.current?.animate(
        {
          opacity: isSealed ? [0, 1] : [1, 0],
          visibility: ["visible", "visible"],
        },
        crossFadeMs,
      );
    wasSealed.current = isSealed;
    if (!isSealed) return;
    if (isTyped.current && root.current !== null)
      successGlow(root.current, {
        after: still() ? crossFadeMs : sealedMs(length),
        holds: "[data-sealed]",
      });
    isTyped.current = false;
  }, [isSealed, length]);

  const enter = (next: string, caret: number) => {
    setMoved({ to: caret });
    if (next === code) return;
    let from = 0;
    while (from < next.length && next[from] === code[from]) from += 1;
    setNewFrom(from);
    isTyped.current = true;
    setOwn(next);
    onValueChange?.(next);
    if (next.length === length) onValueComplete?.(next);
  };

  // React names no change where a script has written into the field itself, so its input is heard as well.
  const taken = useRef<Event>(undefined);
  const take = (raw: string, event: Event) => {
    if (taken.current === event) return;
    taken.current = event;
    const { isComposing: isDraft, data } = event as InputEvent;
    if (isDraft) {
      setDraft(raw);
      return;
    }
    if (draft !== undefined) setDraft(undefined);
    // A whole code that is put in at the caret replaces what is there, as a pasted one does.
    const whole = codeOf(data ?? "", validationType, length);
    if (whole.length === length) {
      enter(whole, length);
      return;
    }
    const caret = field.current?.selectionStart ?? raw.length;
    enter(
      codeOf(raw, validationType, length),
      codeOf(raw.slice(0, caret), validationType, length).length,
    );
  };

  const press = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event) || event.metaKey || event.ctrlKey || event.altKey)
      return;
    if (event.key === "Backspace") {
      if (marked.end - marked.start !== 1 || isBusy || readOnly) return;
      event.preventDefault();
      enter(
        code.slice(0, marked.start) + code.slice(marked.end),
        marked.end === code.length ? marked.start : marked.start - 1,
      );
      return;
    }
    if (event.shiftKey) return;
    const to = {
      ArrowLeft: marked.start - 1,
      ArrowRight: marked.start + 1,
      Home: 0,
      End: length,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    moveTo(to);
  };

  const paste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = codeOf(
      event.clipboardData.getData("text"),
      validationType,
      length,
    );
    if (pasted === "" || isBusy || readOnly) return;
    const { selectionStart, selectionEnd } = event.currentTarget;
    const next = pasteCode(
      code,
      selectionStart ?? code.length,
      selectionEnd ?? code.length,
      pasted,
      length,
    );
    writeInto(event.currentTarget, next.code);
    setMoved({ to: next.caret });
  };

  const button = useRef<HTMLButtonElement>(null);
  const pasteCopied = async () => {
    let copied: string | undefined;
    try {
      copied = await navigator.clipboard.readText();
    } catch {
      // Refused, or the menu of the browser was closed: one types or pastes by hand.
    }
    const input = field.current;
    // The answer may take a while, and the code may be on its way by then.
    if (input === null || input.readOnly || input.disabled) return;
    input.focus();
    if (copied === undefined) return;
    const whole = wholeCodeOf(copied, validationType, length);
    if (whole === undefined) {
      if (button.current !== null) shakeHead(button.current);
      return;
    }
    writeInto(input, whole);
    setMoved({ to: length });
  };

  // A press goes to the cell under it, a double press takes the whole code.
  const goUnder = ({ clientX, detail }: MouseEvent) => {
    if (detail > 1) {
      field.current?.select();
      return;
    }
    const cells = root.current?.querySelectorAll(".ui-code-input__place") ?? [];
    const ends = [...cells].map((cell) => cell.getBoundingClientRect().right);
    if (!invalid) moveTo(placeUnder(clientX, ends));
  };

  // The browser would put its caret behind the text, which is not where the cells are, and the ring would set off for
  // there until the button is let go. A finger has no time between the two, and its tap opens the keyboard.
  const isTouch = useRef(false);
  const pressDown = (event: MouseEvent) => {
    if (event.target !== field.current) return;
    if (event.button !== 0 || isTouch.current || disabled) return;
    event.preventDefault();
    field.current?.focus({ preventScroll: true });
    goUnder(event);
  };

  const keepHidden = (event: ClipboardEvent) => {
    if (mask) event.preventDefault();
  };

  const active = Math.min(marked.start, length - 1);
  const isWide = marked.end - marked.start > 1;
  useLayoutEffect(() => {
    const cells = root.current?.querySelectorAll<HTMLElement>(
      ".ui-code-input__place",
    );
    const cell = cells?.[active];
    if (cell === undefined || root.current === null) return;
    root.current.style.setProperty("--code-at", `${cell.offsetLeft}px`);
    root.current.style.setProperty("--code-cell", `${cell.offsetWidth}px`);
  }, [active, isFocused]);

  const parts = codeGroups(length, groups);
  const isSplit = parts.length > 1;
  const sign = (
    <span className="ui-code-input__sign" data-split={isSplit || undefined}>
      {isSplit && <span className="ui-code-input__dash" />}
      {feedback === "working" && <Spinner size={16} />}
    </span>
  );
  let first = 0;
  return (
    <div
      ref={root}
      className={classes("ui-code-input", className)}
      style={
        {
          "--code-count": length,
          "--code-dashes": parts.length - 1,
          "--code-step": `${stepMs(length)}ms`,
          ...style,
        } as CSSProperties
      }
      onPointerDown={({ pointerType }) => {
        isTouch.current = pointerType === "touch";
      }}
      onMouseDown={pressDown}
      data-source={source}
      data-paste={pasteButton || undefined}
      data-align={align}
      data-sealed={isSealed || undefined}
      data-focused={(isFocused && !isBusy && (invalid || !isWide)) || undefined}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      data-feedback={feedback}
    >
      <BaseInput
        inputMode={validationType === "numeric" ? "numeric" : "text"}
        autoComplete={mask && !isFromManager ? "off" : "one-time-code"}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label={text.label}
        aria-invalid={invalid || undefined}
        minLength={length}
        {...(isFromManager && fromManager)}
        {...((pasteButton || !isFromManager) && noLogin)}
        {...rest}
        ref={useJoinedRef(field, ref)}
        type="text"
        data-mask={mask || undefined}
        className="ui-code-input__field"
        value={draft ?? code}
        disabled={disabled}
        readOnly={readOnly || isBusy}
        onValueChange={(raw, { event }) => take(raw, event)}
        onInput={(event) => {
          onInput?.(event);
          take(event.currentTarget.value, event.nativeEvent);
        }}
        onCompositionEnd={({ currentTarget }) => {
          setDraft(undefined);
          const next = codeOf(currentTarget.value, validationType, length);
          enter(next, next.length);
        }}
        onPaste={paste}
        onClick={(event) => {
          if (isTouch.current) goUnder(event);
        }}
        onCopy={keepHidden}
        onCut={keepHidden}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) press(event);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          setIsFocused(true);
          moveTo(code.length);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          const { value: left } = event.currentTarget;
          if (left !== code) take(left, event.nativeEvent);
          setIsFocused(false);
        }}
      />
      <div className="ui-code-input__cells ui-chrome" aria-hidden>
        {parts.map((size, group) => {
          const start = first;
          first += size;
          return (
            <Fragment key={group}>
              {group > 0 &&
                (group === 1 ? (
                  sign
                ) : (
                  <span className="ui-code-input__sign" data-split>
                    <span className="ui-code-input__dash" />
                  </span>
                ))}
              {Array.from({ length: size }, (_, offset) => {
                const index = start + offset;
                const letter = shown[index];
                return (
                  <span
                    key={index}
                    className="ui-code-input__place"
                    style={{ "--code-nth": index } as CSSProperties}
                  >
                    <span
                      className="ui-code-input__cell ui-lined"
                      data-marked={
                        (isFocused &&
                          isWide &&
                          !invalid &&
                          !isBusy &&
                          index >= marked.start &&
                          index < marked.end) ||
                        undefined
                      }
                    >
                      {letter !== undefined && (
                        <span
                          key={letter}
                          className="ui-code-input__letter"
                          data-dot={mask || undefined}
                          style={
                            {
                              "--code-turn": Math.max(0, index - newFrom),
                            } as CSSProperties
                          }
                        >
                          {mask ? "" : letter}
                        </span>
                      )}
                    </span>
                    <span className="ui-code-input__back" />
                  </span>
                );
              })}
            </Fragment>
          );
        })}
        {!isSplit && feedback !== undefined && sign}
        <span className="ui-code-input__ring ui-lined">
          {isFocused && !isBusy && shown[active] === undefined && (
            <span className="ui-code-input__caret" />
          )}
        </span>
        <span
          ref={seal}
          className="ui-code-input__seal"
          data-beside={(!isSplit && feedback !== undefined) || undefined}
        >
          {check}
          <span className="ui-code-input__word">{text.done}</span>
        </span>
      </div>
      {pasteButton && mayRead && (
        <span
          className="ui-code-input__paste"
          data-away={isBusy || disabled || readOnly || undefined}
        >
          <IconButton
            ref={button}
            label={text.paste}
            tooltipAlign="end"
            onClick={() => void pasteCopied()}
          >
            <Icon icon={ClipboardPaste} size={16} />
          </IconButton>
        </span>
      )}
      <span className="ui-spoken" role="status">
        {feedback === "working" && text.working}
        {isSealed && text.done}
      </span>
    </div>
  );
}
