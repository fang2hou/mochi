"use client";

import { Check, MessageSquareText, Minus, TextCursorInput } from "lucide-react";
import {
  type ReactElement,
  type ReactNode,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./button";
import {
  type ChangesInText,
  ChangesInTextContext,
  keysOfChange,
} from "./change-context";
import { ContentTransition } from "./content-transition";
import { Icon } from "./icon";
import { Input } from "./input";
import { isComposing } from "./is-composing";
import { Shortcut } from "./kbd";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import { presenceProps, usePresence } from "./presence";
import {
  ChangedText,
  type ChangeKind,
  ChangeReason,
  changeSigns,
  type ProposedChangeProps,
  useChangeNames,
  type useChangeText,
} from "./proposed-change";
import { Textarea } from "./textarea";
import { Tooltip } from "./tooltip";
import "./change-mark.css";
import "./rest-unseen";

// What the words stand in as a whole: a passage, a heading, a row of a list or of a table.
export const blockOf = (words: HTMLElement): HTMLElement =>
  words.closest<HTMLElement>(
    "tr, p, li, h1, h2, h3, h4, blockquote, dd, figcaption",
  ) ??
  words.parentElement ??
  words;

// From the inside out, as far as the text goes.
export function listsAround(block: HTMLElement): readonly HTMLElement[] {
  const list = block.parentElement?.closest<HTMLElement>(
    "ul, ol, .ui-proposed-changes",
  );
  return list === null ||
    list === undefined ||
    list.matches(".ui-proposed-changes")
    ? []
    : [list, ...listsAround(list)];
}

// Where the foot of a change stands: after the whole block, or at the end of a row of a list or a cell, and always as wide
// as the text.
function useFoot(words: HTMLElement | null) {
  const [foot, setFoot] = useState<HTMLElement>();
  useLayoutEffect(() => {
    if (words === null) return undefined;
    const block = blockOf(words);
    const made = block.ownerDocument.createElement("div");
    made.className = "ui-change-foot";
    made.contentEditable = "false";
    const around = words.closest("li, td, th");
    if (around === null) block.after(made);
    else around.append(made);
    let indent = 0;
    for (const list of block.matches("li") ? listsAround(block) : [])
      indent += Number.parseFloat(getComputedStyle(list).paddingInlineStart);
    made.style.marginInlineStart = `${-indent}px`;
    setFoot(made);
    return () => {
      made.remove();
      setFoot(undefined);
    };
  }, [words]);
  // Words that were written anew may have come in behind it.
  useLayoutEffect(() => {
    const around = foot?.parentElement;
    const last = around?.lastElementChild;
    if (foot === undefined || around?.matches("li, td, th") !== true) return;
    if (last?.matches(".ui-change-foot") === false) around.append(foot);
  });
  return foot;
}

// A change in a text: its words, its sign in the margin and the foot that opens under its passage.
export function ChangeMark({
  id = "",
  before,
  after,
  unit,
  reason,
  own = false,
  state = "open",
  working = false,
  onTake,
  onLeave,
  editable = false,
  onAskAgain,
  takeLabel,
  leaveLabel,
  ownText,
  className,
}: ProposedChangeProps) {
  const inText = use(ChangesInTextContext)!;
  const { text, kind, take, leave } = useChangeNames({
    before,
    after,
    unit,
    takeLabel,
    leaveLabel,
  });
  const seat = useId();
  const [words, setWords] = useState<HTMLElement | null>(null);
  const { noteStart, hasMarked } = useMarking();
  const isOpen = state === "open";
  const isInHand = isOpen && inText.current === id;
  const isSeat = isInHand && inText.seat === seat;
  const { mounted, closing } = usePresence(isSeat, "--duration-screen");
  const foot = useFoot(words);
  const slot = inText.slots.get(id) ?? foot;
  const Sign = changeSigns[kind];
  const quiet =
    kind === "new" ? (
      <span className="ui-change-mark__place">{text.here}</span>
    ) : (
      before
    );
  const mark = isOpen ? (
    <span
      ref={setWords}
      role="button"
      tabIndex={0}
      aria-expanded={isInHand}
      aria-disabled={working || undefined}
      className={classes("ui-change-mark ui-content ui-touch", className)}
      contentEditable={false}
      data-change={id}
      data-seat={seat}
      data-kind={kind}
      data-hand={isInHand ? (isSeat ? "seat" : "other") : undefined}
      data-lit={inText.lit === id || undefined}
      data-working={working || undefined}
      onPointerEnter={({ pointerType }) => {
        if (pointerType === "mouse") inText.point(id);
      }}
      onPointerLeave={() => inText.point(undefined)}
      onMouseDown={noteStart}
      onClick={(event) => {
        if (working || hasMarked(event, event.currentTarget)) return;
        inText.choose(isSeat ? undefined : id, seat);
      }}
      onKeyDown={(event) => {
        const isPress = event.key === "Enter" || event.key === " ";
        const isMod = event.metaKey || event.ctrlKey || event.altKey;
        if (isMod || working) return;
        if (isPress) inText.choose(isSeat ? undefined : id, seat);
        else if (event.key === "Escape" && isInHand) inText.choose(undefined);
        else return;
        event.preventDefault();
      }}
    >
      <span className="ui-change-mark__sign" aria-hidden>
        <Icon icon={Sign} size={12} />
      </span>
      <span className="ui-beside-words">
        <span className="ui-spoken">
          {working ? text.working : text.proposed}{" "}
        </span>
      </span>
      <span className="ui-change-mark__words">
        {isInHand ? (
          <>
            <span className="ui-change-mark__width" aria-hidden>
              {quiet}
            </span>
            <ChangedText
              before={before}
              after={after}
              whole={unit === "value"}
            />
          </>
        ) : (
          quiet
        )}
      </span>
    </span>
  ) : (
    <span
      ref={setWords}
      className={classes("ui-change-mark", className)}
      contentEditable={false}
      data-change={id}
      data-seat={seat}
      data-state={state}
    >
      <span className="ui-change-mark__words">
        {state === "taken" ? after : before}
      </span>
    </span>
  );
  return (
    <>
      {mark}
      {mounted &&
        slot !== undefined &&
        createPortal(
          <ChangeCard
            {...{ after, kind, reason, own, editable, onTake, onLeave }}
            {...{ onAskAgain, take, leave, text, closing, inText, seat }}
            id={id}
            ownText={ownText ?? text.own}
          />,
          slot,
        )}
    </>
  );
}

export interface ChangeCardProps {
  /** The ID of the change whose reason and buttons open here. */
  readonly id: string;
  /** The ID of this place, as one change can have several. */
  readonly seat: string;
  /** The passage proposed by the agent. Pass an empty string for a deleted passage. */
  readonly after: string;
  /** Whether the change adds text (`new`), removes it (`gone`), or replaces it (`both`). */
  readonly kind: ChangeKind;
  /** The agent's explanation or source for proposing the change. */
  readonly reason: ReactNode;
  /** Shows the badge for text written by the user instead of the agent icon. */
  readonly own: boolean;
  /** The text of that badge. */
  readonly ownText: string;
  /** Lets the user edit the suggestion before accepting it. */
  readonly editable: boolean;
  /** Called when the proposed change is accepted, with the user's version if they edited the suggestion. */
  readonly onTake: (edited?: string) => void;
  /** Called when the proposed change is rejected. */
  readonly onLeave: () => void;
  /** Called with the user's instructions when they ask for another version. */
  readonly onAskAgain: ((why: string) => void) | undefined;
  /** The label of the accept button. */
  readonly take: string;
  /** The label of the reject button. */
  readonly leave: string;
  /** The built-in texts of the buttons and fields, from `useChangeText`. */
  readonly text: ReturnType<typeof useChangeText>;
  /** Whether the card is on its way out. */
  readonly closing: boolean;
  /** The part of the changes around the card that it needs: whether shortcuts are shown, and how another change is chosen. */
  readonly inText: Pick<ChangesInText, "showsKeys" | "choose">;
  /** Treats the words as lines of code, which keep their indent and use the font of code. */
  readonly isCode?: boolean;
  /** What stands at the beginning of the row, such as a choice between two versions. */
  readonly children?: ReactNode;
  /** Replaces the tools and buttons while there is nothing to decide, such as for an earlier version. */
  readonly instead?: ReactNode;
}

// What one does with the change in hand, under its words or its lines.
export function ChangeCard({
  id,
  seat,
  after,
  kind,
  reason,
  own,
  ownText,
  editable,
  onTake,
  onLeave,
  onAskAgain,
  take,
  leave,
  text,
  closing,
  inText,
  isCode = false,
  children,
  instead,
}: ChangeCardProps) {
  const [mode, setMode] = useState<"read" | "edit" | "ask">("read");
  const [words, setWords] = useState(after);
  const [why, setWhy] = useState("");
  const [others, setOthers] = useState<readonly string[]>([]);
  const card = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const marks = card.current
      ?.closest("[data-changes]")
      ?.querySelectorAll<HTMLElement>(`[data-change="${CSS.escape(id)}"]`);
    setOthers(
      [...(marks ?? [])].flatMap(({ dataset }) =>
        dataset["seat"] === seat ? [] : (dataset["seat"] ?? []),
      ),
    );
  }, [id, seat]);
  useEffect(() => {
    if (mode !== "read")
      card.current
        ?.querySelector<HTMLElement>("textarea, input")
        ?.focus({ preventScroll: true });
  }, [mode]);
  const close = () => {
    setMode("read");
    setWords(after);
    card.current
      ?.closest("[data-changes]")
      ?.querySelector<HTMLElement>(`[data-seat="${CSS.escape(seat)}"]`)
      ?.focus({ preventScroll: true });
  };
  const written = isCode ? words : words.trim();
  const ask = () => {
    if (why.trim() !== "") onAskAgain?.(why.trim());
  };
  const [other] = others;
  const reasonLine = (
    <ChangeReason
      className="ui-change-card__reason"
      own={own}
      ownText={ownText}
    >
      {reason}
    </ChangeReason>
  );
  const tools = (
    <span className="ui-change-card__tools">
      {editable && kind !== "gone" && (
        <IconButton
          label={text.edit}
          size="compact"
          tone="plain"
          onClick={() => {
            setWords(after);
            setMode("edit");
          }}
        >
          <Icon icon={TextCursorInput} />
        </IconButton>
      )}
      {onAskAgain !== undefined && (
        <IconButton
          label={text.ask}
          size="compact"
          tone="plain"
          onClick={() => setMode("ask")}
        >
          <Icon icon={MessageSquareText} />
        </IconButton>
      )}
    </span>
  );
  const hint = (
    label: string,
    keys: readonly string[],
    button: ReactElement,
  ) =>
    inText.showsKeys ? (
      <Tooltip label={label} shortcut={<Shortcut keys={keys} />} side="bottom">
        {button as ReactElement<Record<string, unknown>>}
      </Tooltip>
    ) : (
      button
    );
  const buttons = (
    <span className="ui-change-card__buttons ui-button-row">
      {hint(
        leave,
        keysOfChange.leave,
        <Button tone="quiet" size="compact" onClick={onLeave}>
          {leave}
        </Button>,
      )}
      {hint(
        take,
        keysOfChange.take,
        <Button
          tone="primary"
          size="compact"
          leading={<Icon icon={kind === "gone" ? Minus : Check} size={14} />}
          onClick={() => onTake()}
        >
          {take}
        </Button>,
      )}
    </span>
  );
  const together = other !== undefined && (
    <span className="ui-change-card__together">
      <span>{text.elsewhere}</span>
      <Button tone="plain" size="tiny" onClick={() => inText.choose(id, other)}>
        {text.show}
      </Button>
    </span>
  );
  const shown = {
    read: (
      <div className="ui-change-card__row">
        {children}
        {reasonLine}
        {instead === undefined ? (
          <>
            {together}
            <span className="ui-change-card__end">
              {tools}
              {buttons}
            </span>
          </>
        ) : (
          <span className="ui-change-card__end">
            <span className="ui-change-card__buttons ui-button-row">
              {instead}
            </span>
          </span>
        )}
      </div>
    ),
    edit: (
      <div className="ui-change-card__lines">
        <Textarea
          aria-label={text.edit}
          minRows={1}
          value={words}
          onValueChange={setWords}
          onSubmit={(value) => onTake(isCode ? value : value.trim())}
          {...(isCode && {
            className: "ui-change-card__code",
            spellCheck: false,
          })}
        />
        <div className="ui-change-card__foot">
          <span className="ui-change-card__buttons ui-button-row">
            <Button tone="quiet" size="compact" onClick={close}>
              {text.cancel}
            </Button>
            <Button
              tone="primary"
              size="compact"
              leading={<Icon icon={Check} size={14} />}
              disabled={words.trim() === ""}
              onClick={() => onTake(written)}
            >
              {text.takeEdited}
            </Button>
          </span>
        </div>
      </div>
    ),
    ask: (
      <div className="ui-change-card__lines">
        <Input
          aria-label={text.ask}
          placeholder={text.why}
          value={why}
          onValueChange={setWhy}
          onEnter={ask}
        />
        <div className="ui-change-card__foot">
          <span className="ui-change-card__buttons ui-button-row">
            <Button tone="quiet" size="compact" onClick={close}>
              {text.cancel}
            </Button>
            <Button
              tone="primary"
              size="compact"
              disabled={why.trim() === ""}
              onClick={ask}
            >
              {text.send}
            </Button>
          </span>
        </div>
      </div>
    ),
  }[mode];
  return (
    <div
      ref={card}
      role="group"
      aria-label={text.proposed}
      className="ui-change-card"
      data-code={isCode || undefined}
      {...presenceProps(closing)}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || isComposing(event)) return;
        event.preventDefault();
        event.stopPropagation();
        if (mode === "read") inText.choose(undefined);
        else close();
      }}
    >
      <div className="ui-change-card__fold">
        <div className="ui-change-card__inside">
          <ContentTransition value={mode}>{shown}</ContentTransition>
        </div>
      </div>
    </div>
  );
}
