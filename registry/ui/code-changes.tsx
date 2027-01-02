"use client";

import { PencilLine, UnfoldVertical, X } from "lucide-react";
import {
  type ClipboardEvent,
  Component,
  type ComponentProps,
  type CSSProperties,
  memo,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button } from "./button";
import { ChangeCard } from "./change-mark";
import {
  type ChangedLines,
  type CodeEdit,
  type CodeLine,
  type CodeToken,
  codeWith,
  groupsOf,
  linesIn,
  type LinePair,
  partsOf,
  piecesOf,
  stackedLines,
} from "./code-lines";
import { keepFootInView } from "./foot-in-view";
import { still } from "./glide";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import { usePresence } from "./presence";
import { pressClass } from "./press";
import { useChangeText } from "./proposed-change";
import { ScrollArea } from "./scroll-area";
import { scrollerOf } from "./scroller-of";
import { SegmentedControl } from "./segmented-control";
import { Spinner } from "./spinner";
import { watchSize } from "./together";
import { useUiLocale, useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./code-changes.css";

export {
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
  editsBetween,
} from "./code-lines";

export interface CodeAttempt {
  readonly edits: readonly CodeEdit[];
  readonly reason?: ReactNode;
  // The step of the run that made it, such as "Step 4": a button that leads there.
  readonly step?: string;
  // What came of it, such as a failed test: it is told where one reads an earlier attempt.
  readonly outcome?: ReactNode;
}

// Of several places that change together the first one is the main one, wherever it stands in the file: it has the reason
// and, until another one is pressed, the buttons.
export interface CodeChange extends CodeAttempt {
  readonly id: string;
  readonly state?: "open" | "taken" | "left";
  // The agent is still writing it, so there is nothing to decide yet.
  readonly working?: boolean;
  // What the agent tried before, the first one first.
  readonly earlier?: readonly CodeAttempt[];
}

const passageMs = 240;
// What was decided goes its way before it is a part of the code around it, a little after the passage to the next one.
const settlingMs = 320;
const clear = 16;
// The view fades out at its foot.
const clearBelow = 48;
const leastBeside = 600;
const linesInChunk = 60;

const eased = (share: number) =>
  share < 0.5 ? 4 * share ** 3 : 1 - (2 - 2 * share) ** 3 / 2;

const hiddenLines: ByLanguage<(lines: number) => string> = {
  ja: (lines) => `${lines}行を表示`,
  zh: (lines) => `展开 ${lines} 行`,
  "zh-Hant": (lines) => `展開 ${lines} 行`,
  ko: (lines) => `${lines}줄 펼치기`,
  fr: (lines) => `Afficher ${lines} lignes`,
  en: (lines) => `Show ${lines} lines`,
};

const ordinalEnds: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: "st",
  two: "nd",
  few: "rd",
};
const englishPlural = new Intl.PluralRules("en", { type: "ordinal" });
const inEnglish = (place: number) =>
  `${place}${ordinalEnds[englishPlural.select(place)] ?? "th"}`;

const attemptNames: ByLanguage<(attempt: number) => string> = {
  ja: (attempt) => `${attempt}回目`,
  zh: (attempt) => `第 ${attempt} 版`,
  "zh-Hant": (attempt) => `第 ${attempt} 版`,
  ko: (attempt) => `${attempt}차`,
  fr: (attempt) => (attempt === 1 ? "1er" : `${attempt}e`),
  en: inEnglish,
};

const backTo: ByLanguage<(attempt: number) => string> = {
  ja: (attempt) => `${attempt}回目に戻る`,
  zh: (attempt) => `回到第 ${attempt} 版`,
  "zh-Hant": (attempt) => `回到第 ${attempt} 版`,
  ko: (attempt) => `${attempt}차로 돌아가기`,
  fr: (attempt) => `Revenir au ${attempt}e`,
  en: (attempt) => `Back to the ${inEnglish(attempt)}`,
};

const noChanges: readonly CodeChange[] = [];

const isSettled = ({ state }: CodeChange) =>
  state === "taken" || state === "left";

const plainTokens = (code: string): readonly (readonly CodeToken[])[] =>
  linesIn(code).map((text) => [{ text }]);

const signs = { same: "", gone: "−", new: "+" } as const;

interface LineProps {
  readonly line: CodeLine | undefined;
  readonly tokens: readonly CodeToken[] | undefined;
  readonly spoken: string | undefined;
  readonly lit: boolean;
  readonly side?: "old" | "next";
}

const Line = memo(function Line({
  line,
  tokens,
  spoken,
  lit,
  side,
}: LineProps) {
  if (line === undefined)
    return <div className="ui-code-changes__line" data-kind="none" />;
  const { kind, text, old, next, changed } = line;
  const indent = text.length - text.trimStart().length;
  const room = text.slice(0, indent).replaceAll("\t", "  ").length;
  const number = side === "old" ? old : next;
  return (
    <div
      className="ui-code-changes__line"
      data-kind={kind}
      data-lit={lit || undefined}
    >
      <span className="ui-code-changes__gutter ui-chrome" aria-hidden>
        <span data-number={number ?? ""} />
        <span data-sign={signs[kind]} />
      </span>
      {spoken !== undefined && kind !== "same" && (
        <span className="ui-beside-words">
          <span className="ui-spoken">{spoken} </span>
        </span>
      )}
      <code
        data-code={side ?? (kind === "gone" ? "old" : "next")}
        data-kind={kind}
        style={{ "--indent": room } as CSSProperties}
      >
        {piecesOf(tokens ?? [{ text }], changed, indent).map(
          ({ from, kind, text, isChanged }) =>
            text === "" ? null : from < indent ? (
              <span key={from} data-indent="">
                {text}
              </span>
            ) : isChanged ? (
              <mark key={from}>{text}</mark>
            ) : kind === undefined ? (
              text
            ) : (
              <span key={from} data-kind={kind}>
                {text}
              </span>
            ),
        )}
      </code>
    </div>
  );
});

interface Painted {
  readonly old: readonly (readonly CodeToken[])[];
  readonly next: readonly (readonly CodeToken[])[];
}

interface LinesProps {
  readonly pairs: readonly LinePair[];
  readonly beside: boolean;
  readonly painted: Painted;
  readonly shown: readonly [from: number, to: number] | undefined;
}

function Lines({ pairs, beside, painted, shown }: LinesProps) {
  const text = useUiText({
    ja: { gone: "削除", new: "追加" },
    zh: { gone: "删除", new: "新增" },
    "zh-Hant": { gone: "刪除", new: "新增" },
    ko: { gone: "삭제", new: "추가" },
    fr: { gone: "Supprimée", new: "Ajoutée" },
    en: { gone: "Removed", new: "Added" },
  });
  const isLit = ({ next }: CodeLine) =>
    shown !== undefined &&
    next !== undefined &&
    next >= shown[0] &&
    next <= shown[1];
  const propsOf = (line: CodeLine) => ({
    line,
    tokens:
      line.next === undefined
        ? painted.old[(line.old ?? 0) - 1]
        : painted.next[line.next - 1],
    spoken: line.kind === "same" ? undefined : text[line.kind],
    lit: isLit(line),
  });
  const none = { line: undefined, tokens: undefined, spoken: undefined };
  if (!beside)
    return stackedLines(pairs).map((line) => (
      <Line
        key={`${line.kind === "gone" ? "-" : ""}${line.next ?? line.old}`}
        {...propsOf(line)}
      />
    ));
  return pairs.map(({ old, next }, index) => (
    <div key={index} className="ui-code-changes__pair">
      <Line
        {...(old === undefined ? { ...none, lit: false } : propsOf(old))}
        side="old"
      />
      <Line
        {...(next === undefined ? { ...none, lit: false } : propsOf(next))}
        side="next"
      />
    </div>
  ));
}

// Far from the view the browser leaves out what a chunk holds, so a long file scrolls as a short one does.
function Chunks({ pairs, ...rest }: LinesProps) {
  if (pairs.length <= linesInChunk) return <Lines pairs={pairs} {...rest} />;
  return Array.from(
    { length: Math.ceil(pairs.length / linesInChunk) },
    (_, index) => {
      const lines = pairs.slice(
        index * linesInChunk,
        (index + 1) * linesInChunk,
      );
      return (
        <div
          key={index}
          className="ui-code-changes__chunk"
          style={{ "--chunk-lines": lines.length } as CSSProperties}
        >
          <Lines pairs={lines} {...rest} />
        </div>
      );
    },
  );
}

interface FoldProps {
  readonly lines: number;
  readonly onOpen: () => void;
}

function Fold({ lines, onOpen }: FoldProps) {
  const locale = useUiLocale();
  return (
    <button
      type="button"
      className={`ui-code-changes__fold ${pressClass}`}
      onClick={onOpen}
    >
      <Icon icon={UnfoldVertical} size={14} />
      <span className="ui-tabular">{textIn(hiddenLines, locale)(lines)}</span>
    </button>
  );
}

interface Actions {
  readonly canDecide: boolean;
  readonly showsKeys: boolean;
  readonly choose: (id: string | undefined, seat?: string) => void;
  readonly point: (id: string | undefined) => void;
  readonly onTake: (id: string, edits?: readonly CodeEdit[]) => void;
  readonly onLeave: (id: string) => void;
  readonly onAskAgain: ((id: string, why: string) => void) | undefined;
  readonly onStep: ((id: string, attempt: number) => void) | undefined;
}

interface ChangedProps extends Omit<LinesProps, "pairs"> {
  readonly part: ChangedLines;
  readonly change: CodeChange;
  // The attempt that is shown, from 0 on.
  readonly attempt: number;
  readonly onAttempt: (attempt: number) => void;
  readonly hand: "seat" | "other" | undefined;
  // Decided a moment ago: what does not stay goes.
  readonly going: "taken" | "left" | undefined;
  readonly isLit: boolean;
  readonly actions: Actions;
}

function Changed({
  part,
  change,
  attempt,
  onAttempt,
  hand,
  going,
  isLit,
  actions,
  ...rest
}: ChangedProps) {
  const text = useChangeText();
  const locale = useUiLocale();
  const ui = useUiText({
    ja: { attempts: "エージェントの案", same: "同じ変更の別の箇所" },
    zh: { attempts: "各版修改", same: "同一处修改的另一部分" },
    "zh-Hant": { attempts: "各版修改", same: "同一項修改的另一部分" },
    ko: { attempts: "에이전트의 시도", same: "같은 변경의 다른 부분" },
    fr: {
      attempts: "Essais de l’agent",
      same: "Même modification, autre endroit",
    },
    en: { attempts: "Attempts", same: "Part of the same change" },
  });
  const seat = useId();
  const box = useRef<HTMLElement>(null);
  const foot = useRef<HTMLDivElement>(null);
  const { noteStart, hasMarked } = useMarking();
  const { id, working = false, earlier = [] } = change;
  const shown = earlier[attempt] ?? change;
  const { step } = shown;
  const { place } = part;
  const isSeat = hand === "seat";
  const { mounted, closing } = usePresence(
    isSeat && !working,
    "--duration-screen",
  );
  const canPress = actions.canDecide && !working && going === undefined;
  const isEarlier = attempt < earlier.length;
  const press = () => actions.choose(isSeat ? undefined : id, seat);
  const edit = shown.edits[place];
  const attemptName = textIn(attemptNames, locale);
  // Where nothing is said and nothing can be pressed, the lines speak for themselves.
  const hasHead =
    actions.canDecide ||
    working ||
    shown.reason !== undefined ||
    step !== undefined;
  const hasFoot = mounted && edit !== undefined;
  useLayoutEffect(() => {
    if (!hasFoot || box.current === null || foot.current === null)
      return undefined;
    const lines = box.current.querySelector<HTMLElement>(
      ".ui-code-changes__lines",
    );
    return keepFootInView(
      foot.current,
      box.current,
      () => lines?.offsetTop ?? 0,
    );
  }, [hasFoot]);
  return (
    <section
      ref={box}
      className="ui-code-changes__change"
      data-going={going}
      data-hand={hand}
      data-lit={isLit || undefined}
      data-working={working || undefined}
      onPointerEnter={({ pointerType }) => {
        if (pointerType === "mouse") actions.point(id);
      }}
      onPointerLeave={() => actions.point(undefined)}
    >
      <span className="ui-code-changes__ground" aria-hidden />
      {hasHead && (
        <div className="ui-code-changes__head ui-content">
          <div className="ui-code-changes__told">
            {step !== undefined &&
              place === 0 &&
              actions.onStep !== undefined && (
                <Button
                  tone="plain"
                  size="tiny"
                  className="ui-code-changes__step"
                  onClick={() => actions.onStep?.(id, attempt)}
                >
                  {step}
                </Button>
              )}
            <div
              className="ui-code-changes__reason ui-touch"
              data-change={id}
              data-seat={seat}
              data-place={place}
              onMouseDown={noteStart}
              {...(canPress && {
                role: "button",
                tabIndex: 0,
                "aria-expanded": isSeat,
                onClick: (event) => {
                  if (!hasMarked(event, event.currentTarget)) press();
                },
                onKeyDown: (event) => {
                  const isMod = event.metaKey || event.ctrlKey || event.altKey;
                  if (isMod) return;
                  if (event.key === "Enter" || event.key === " ") press();
                  else if (event.key === "Escape" && hand !== undefined)
                    actions.choose(undefined);
                  else return;
                  event.preventDefault();
                },
              })}
            >
              <span className="ui-code-changes__mark" aria-hidden>
                {working ? (
                  <Spinner size={12} />
                ) : (
                  <Icon icon={PencilLine} size={12} />
                )}
              </span>
              <span className="ui-beside-words">
                <span className="ui-spoken">
                  {working ? text.working : text.proposed}{" "}
                </span>
              </span>
              {place === 0 ? shown.reason : ui.same}
            </div>
          </div>
        </div>
      )}
      <div
        className="ui-code-changes__lines ui-touch"
        onMouseDown={noteStart}
        onClick={(event) => {
          if (canPress && !isSeat && !hasMarked(event, event.currentTarget))
            press();
        }}
      >
        <Lines pairs={part.pairs} {...rest} />
      </div>
      {hasFoot && (
        <div ref={foot} className="ui-code-changes__foot ui-chrome">
          <ChangeCard
            isCode
            id={id}
            seat={seat}
            after={edit.add.replace(/\n$/, "")}
            kind={edit.add === "" ? "gone" : "both"}
            reason={undefined}
            own={false}
            ownText={text.own}
            editable
            onTake={(edited) =>
              actions.onTake(
                id,
                edited === undefined
                  ? undefined
                  : shown.edits.map((each, index) =>
                      index === place
                        ? {
                            ...each,
                            add:
                              edited === "" ? "" : edited.replace(/\n*$/, "\n"),
                          }
                        : each,
                    ),
              )
            }
            onLeave={() => actions.onLeave(id)}
            onAskAgain={
              actions.onAskAgain === undefined
                ? undefined
                : (why) => actions.onAskAgain?.(id, why)
            }
            take={text.take}
            leave={text.leave}
            text={text}
            closing={closing}
            inText={{
              showsKeys: actions.showsKeys,
              choose: actions.choose,
            }}
            instead={
              isEarlier ? (
                <Button
                  tone="quiet"
                  size="compact"
                  onClick={() => onAttempt(earlier.length)}
                >
                  {textIn(backTo, locale)(earlier.length + 1)}
                </Button>
              ) : undefined
            }
          >
            {earlier.length > 0 && (
              <SegmentedControl
                label={ui.attempts}
                size="compact"
                options={[...earlier, change].map((_, index) => ({
                  value: `${index}`,
                  label: attemptName(index + 1),
                }))}
                value={`${attempt}`}
                onValueChange={(value) => onAttempt(Number(value))}
              />
            )}
            {isEarlier && shown.outcome !== undefined && (
              <span className="ui-code-changes__outcome">
                <Icon icon={X} size={14} />
                <span>{shown.outcome}</span>
              </span>
            )}
          </ChangeCard>
        </div>
      )}
    </section>
  );
}

interface Seen {
  readonly held: Element;
  readonly top: number;
}

interface SteadyProps {
  // What the lines depend on.
  readonly of: readonly unknown[];
  readonly look: () => Seen | undefined;
  readonly settle: (seen: Seen | undefined) => void;
  readonly children: ReactNode;
}

// Looks where the lines stand in the last moment before they change, which no hook can.
class Steady extends Component<SteadyProps> {
  override getSnapshotBeforeUpdate({ of }: SteadyProps) {
    return of.every((each, index) => each === this.props.of[index])
      ? null
      : { seen: this.props.look() };
  }

  override componentDidUpdate(
    _: SteadyProps,
    __: unknown,
    last: { readonly seen: Seen | undefined } | null,
  ) {
    if (last !== null) this.props.settle(last.seen);
  }

  override render() {
    return this.props.children;
  }
}

// The code that was marked, without numbers, signs and the lines that go.
function copyCode(event: ClipboardEvent<HTMLElement>) {
  const { target, currentTarget, clipboardData } = event;
  const selection = currentTarget.ownerDocument.getSelection();
  if (selection === null || selection.isCollapsed || selection.rangeCount === 0)
    return;
  if (target instanceof Element && target.matches("input, textarea")) return;
  const range = selection.getRangeAt(0);
  const touched = [
    ...currentTarget.querySelectorAll<HTMLElement>("[data-code]"),
  ].filter((line) => range.intersectsNode(line));
  const isBeside = currentTarget.dataset["view"] === "beside";
  const side = touched[0]?.dataset["code"];
  const stays = touched.filter(({ dataset }) =>
    isBeside ? dataset["code"] === side : dataset["kind"] !== "gone",
  );
  const lines = stays.length === 0 ? touched : stays;
  if (lines.length === 0) return;
  const words = lines.map((line) => {
    const part = currentTarget.ownerDocument.createRange();
    part.selectNodeContents(line);
    if (line.contains(range.startContainer))
      part.setStart(range.startContainer, range.startOffset);
    if (line.contains(range.endContainer))
      part.setEnd(range.endContainer, range.endOffset);
    return part.toString();
  });
  clipboardData.setData("text/plain", words.join("\n"));
  event.preventDefault();
}

// Signs of ideographs are about as wide as two letters of code.
const lettersIn = (text: string) =>
  text.length + (text.match(/[\u1100-\u{1FFFF}]/gu)?.length ?? 0);

export interface CodeChangesProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** The code as it was before any change. */
  readonly code: string;
  /** What an agent changed in it. Without changes the code is shown as it is, and lines that did not change are folded beside those that did. */
  readonly changes?: readonly CodeChange[];
  /** `stacked` shows removed lines above the added ones, `beside` shows both versions side by side where there is room. */
  readonly view?: "stacked" | "beside";
  /** Wraps long lines instead of scrolling them sideways. */
  readonly wrap?: boolean;
  /** How many unchanged lines stay visible around a change. */
  readonly context?: number;
  /** Splits code into lines of tokens with a `kind`, using a highlighter of yours. Keep the function stable between renders. */
  readonly highlight?: (code: string) => readonly (readonly CodeToken[])[];
  /** The first and last line to highlight and scroll to, counted in the code as it is now. */
  readonly shownLines?: readonly [from: number, to: number] | undefined;
  /** The ID of the active change, whose buttons are shown. */
  readonly current?: string | undefined;
  /** Called with the ID of the clicked change, or `undefined` when it closes. */
  readonly onCurrentChange?: (id: string | undefined) => void;
  /** The ID of the highlighted change, such as the one whose list row is hovered. */
  readonly lit?: string | undefined;
  /** Called with the ID of the change under the pointer, or `undefined` when the pointer leaves. */
  readonly onPoint?: (id: string | undefined) => void;
  /** Which attempt of the active change is shown, counted from 0. Leave it out for the latest one; the earlier ones can only be read. */
  readonly attempt?: number | undefined;
  /** Called with the chosen attempt, or `undefined` for the latest one. */
  readonly onAttemptChange?: (attempt: number | undefined) => void;
  /** Called when a change is accepted, with its edits if the user rewrote them. Omit it to only compare. */
  readonly onTake?: (id: string, edits?: readonly CodeEdit[]) => void;
  /** Called when a change is rejected. */
  readonly onLeave?: (id: string) => void;
  /** Called with the user's instructions when they ask for another version. */
  readonly onAskAgain?: (id: string, why: string) => void;
  /** Called with the ID of a change when its `step` is clicked, and with the attempt that is shown, counted from 0. */
  readonly onStep?: (id: string, attempt: number) => void;
  /** Shows the `changeKeys` shortcuts in tooltips. */
  readonly showsKeys?: boolean;
  /** Accessible name of the code, such as the file name. */
  readonly label?: string;
}

// A file as it is, or with what an agent changed in it: each change with its reason above it, and the one in hand on one
// ground with its buttons.
export function CodeChanges({
  code,
  changes = noChanges,
  view = "stacked",
  wrap = false,
  context = 3,
  highlight = plainTokens,
  shownLines,
  current,
  onCurrentChange,
  lit,
  onPoint,
  attempt,
  onAttemptChange,
  onTake,
  onLeave,
  onAskAgain,
  onStep,
  showsKeys = false,
  label,
  className,
  style,
  ref,
  ...rest
}: CodeChangesProps) {
  const text = useUiText(
    {
      ja: { label: "コード" },
      zh: { label: "代码" },
      "zh-Hant": { label: "程式碼" },
      ko: { label: "코드" },
      fr: { label: "Code" },
      en: { label: "Code" },
    },
    { label },
  );
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const focused = useRef<Element>(null);
  const before = useRef<{ current?: string | undefined; shown?: string }>({});
  const [chosen, setChosen] = useState<{ id: string; place: number }>();
  const [ownAttempt, setOwnAttempt] = useState<{ id: string; at: number }>();
  const [opened, setOpened] = useState<readonly string[]>([]);
  const [isNarrow, setNarrow] = useState(false);

  const states = changes
    .map(({ id, state = "open" }) => `${id} ${state}`)
    .join("\n");
  const [known, setKnown] = useState(states);
  const [going, setGoing] = useState<readonly string[]>([]);
  if (known !== states) {
    setKnown(states);
    const open = new Set(known.split("\n"));
    const decided = changes.filter(
      (change) => isSettled(change) && open.has(`${change.id} open`),
    );
    if (decided.length > 0 && !still()) setGoing(decided.map(({ id }) => id));
  }
  useEffect(() => {
    if (going.length === 0) return undefined;
    const end = window.setTimeout(() => setGoing([]), settlingMs);
    return () => window.clearTimeout(end);
  }, [going]);

  if (ownAttempt !== undefined && ownAttempt.id !== current)
    setOwnAttempt(undefined);
  const chosenAttempt =
    onAttemptChange === undefined ? ownAttempt?.at : attempt;
  const attemptOf = ({ id, earlier = [] }: CodeChange) =>
    id === current
      ? Math.min(chosenAttempt ?? earlier.length, earlier.length)
      : earlier.length;
  const triedOf = chosenAttempt === undefined ? undefined : current;
  const shownChanges = useMemo(
    () =>
      changes.map((change) => {
        const { id, earlier = [], state = "open" } = change;
        const tried =
          state !== "open" || id !== triedOf || chosenAttempt === undefined
            ? undefined
            : earlier[chosenAttempt];
        return {
          ...change,
          state: going.includes(id) ? "open" : state,
          edits: tried?.edits ?? change.edits,
        } as const;
      }),
    [changes, triedOf, chosenAttempt, going],
  );
  const parts = useMemo(
    () => partsOf(code, shownChanges),
    [code, shownChanges],
  );
  const now = useMemo(
    () => (changes.length === 0 ? code : codeWith(code, shownChanges)),
    [code, changes, shownChanges],
  );
  const old = useMemo(() => highlight(code), [highlight, code]);
  const next = useMemo(
    () => (now === code ? old : highlight(now)),
    [highlight, now, code, old],
  );
  const painted = useMemo(() => ({ old, next }), [old, next]);
  const [digits, letters] = useMemo(() => {
    const lines = parts.flatMap(({ pairs }) =>
      pairs.flatMap(({ old, next }) => [old?.text ?? "", next?.text ?? ""]),
    );
    return [
      `${Math.max(linesIn(code).length, linesIn(now).length)}`.length,
      Math.max(0, ...lines.map(lettersIn)),
    ];
  }, [parts, code, now]);

  const groups = useMemo(
    () =>
      parts.map((part, index) =>
        part.kind === "changed"
          ? []
          : groupsOf(part, context, index === 0, index === parts.length - 1),
      ),
    [parts, context],
  );
  const foldOf = ([first]: readonly LinePair[]) => `${first?.old?.old}`;
  const sought =
    shownLines &&
    groups
      .flat()
      .find(
        ({ pairs, isFar }) =>
          isFar &&
          !opened.includes(foldOf(pairs)) &&
          pairs.some(
            ({ next }) =>
              next?.next !== undefined &&
              next.next >= shownLines[0] &&
              next.next <= shownLines[1],
          ),
      );
  if (sought !== undefined) setOpened([...opened, foldOf(sought.pairs)]);

  const seatAt = chosen?.id === current ? (chosen?.place ?? 0) : 0;
  const isBeside = view === "beside" && !isNarrow;
  const shown = shownLines?.join(" ");

  useLayoutEffect(() => {
    const box = root.current;
    const area = box?.firstElementChild;
    if (!box || !area) return undefined;
    const measure = () => {
      const width = area.clientWidth;
      return () => {
        if (width > 0) setNarrow(width < leastBeside);
        box.style.setProperty("--code-view", `${width}px`);
        return undefined;
      };
    };
    measure()();
    const watch = watchSize(measure);
    watch.observe(area);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const headAt = (id: string | undefined, place = 0) => {
    if (id === undefined) return undefined;
    const heads = [
      ...(root.current?.querySelectorAll<HTMLElement>(
        `[data-change="${CSS.escape(id)}"]`,
      ) ?? []),
    ];
    return (
      heads.find(({ dataset }) => dataset["place"] === `${place}`) ?? heads[0]
    );
  };

  const look = (): Seen | undefined => {
    const box = root.current;
    if (box === null) return undefined;
    const { activeElement } = box.ownerDocument;
    focused.current = box.contains(activeElement) ? activeElement : null;
    const view = scrollerOf(box);
    const edge =
      view === box.ownerDocument.documentElement
        ? 0
        : view.getBoundingClientRect().top;
    const isIn = (element: Element | undefined) => {
      if (element === undefined) return false;
      const { top } = element.getBoundingClientRect();
      return top >= edge && top < edge + view.clientHeight;
    };
    const hand = headAt(current, seatAt) ?? headAt(before.current.current);
    const held = isIn(hand)
      ? hand
      : [
          ...box.querySelectorAll(
            ".ui-code-changes__line:not([data-kind=none]), [data-change]",
          ),
        ].find((line) => line.getBoundingClientRect().bottom > edge);
    return held === undefined
      ? undefined
      : { held, top: held.getBoundingClientRect().top };
  };

  const settle = (seen: Seen | undefined, isFirst = false) => {
    const box = root.current;
    if (box === null) return;
    const isOther = isFirst || before.current.current !== current;
    const isElsewhere = isFirst || before.current.shown !== shown;
    before.current = { current, ...(shown !== undefined && { shown }) };
    const target =
      isOther && current !== undefined
        ? headAt(current, seatAt)?.closest(".ui-code-changes__change")
        : isElsewhere && shown !== undefined
          ? box.querySelector(".ui-code-changes__line[data-lit]")
          : undefined;
    const held = target ?? seen?.held;
    if (!held?.isConnected) return;
    const isSeen = seen?.held.isConnected === true;
    const scroller = scrollerOf(box);
    if (isSeen) {
      const off = seen.held.getBoundingClientRect().top - seen.top;
      if (Math.abs(off) > 0.5) scroller.scrollTop += off;
    }
    const isPage = scroller === box.ownerDocument.documentElement;
    const upper = isPage ? 0 : scroller.getBoundingClientRect().top;
    const from = held.getBoundingClientRect().top;
    // Asked anew on the way, for the foot of the change is still growing, and what floats below it may be coming.
    const placeOf = () => {
      if (target === undefined || target === null) return from;
      const below = Math.max(
        clearBelow,
        Number.parseFloat(getComputedStyle(scroller).scrollPaddingBottom) || 0,
      );
      const lines =
        target.closest(".ui-code-changes__change") === target
          ? target
          : [...box.querySelectorAll(".ui-code-changes__line[data-lit]")].at(
              -1,
            );
      const growing = target.querySelector(
        ".ui-change-card:not([data-closing]) .ui-change-card__inside",
      );
      const fold = growing?.closest(".ui-change-card");
      const height =
        (lines ?? target).getBoundingClientRect().bottom -
        target.getBoundingClientRect().top +
        (growing?.getBoundingClientRect().height ?? 0) -
        (fold?.getBoundingClientRect().height ?? 0);
      const top = Math.max(
        upper + clear,
        Math.min(from, upper + scroller.clientHeight - below - height),
      );
      return from < upper + clear ? upper + clear + 24 : top;
    };
    cancelAnimationFrame(frame.current);
    const hold = (share: number) => {
      const off =
        held.getBoundingClientRect().top -
        (from + (placeOf() - from) * (isFirst ? 1 : eased(share)));
      if (Math.abs(off) > 0.5) scroller.scrollTop += off;
    };
    if (still()) {
      hold(1);
      return;
    }
    const letGo = () => {
      cancelAnimationFrame(frame.current);
      scroller.removeEventListener("wheel", letGo);
      scroller.removeEventListener("touchmove", letGo);
    };
    const begun = performance.now();
    const step = (at: number) => {
      const share = Math.min(1, Math.max(0, (at - begun) / (passageMs + 30)));
      if (!held.isConnected) return;
      hold(share);
      if (share < 1) frame.current = requestAnimationFrame(step);
      else letGo();
    };
    scroller.addEventListener("wheel", letGo, { passive: true });
    scroller.addEventListener("touchmove", letGo, { passive: true });
    if (isFirst) hold(1);
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const active = focused.current;
    if (active === null) return;
    if (active.isConnected && active.closest("[data-going]") === null) return;
    // The button that was pressed goes with its change, so the keys go on from the next one.
    (headAt(current) ?? root.current)?.focus({ preventScroll: true });
  }, [current]);

  // A file that is opened at a place stands there from the first frame on, also while the foot of the change grows.
  useLayoutEffect(() => {
    settle(undefined, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once
  }, []);

  const actions: Actions = {
    canDecide: onTake !== undefined,
    showsKeys,
    choose: (id, seat) => {
      const head =
        seat === undefined
          ? undefined
          : root.current?.querySelector<HTMLElement>(
              `[data-seat="${CSS.escape(seat)}"]`,
            );
      setChosen(
        id === undefined
          ? undefined
          : { id, place: Number(head?.dataset["place"] ?? 0) },
      );
      onCurrentChange?.(id);
    },
    point: (id) => onPoint?.(id),
    onTake: (id, edits) => onTake?.(id, edits),
    onLeave: (id) => onLeave?.(id),
    onAskAgain,
    onStep,
  };
  const lines = { beside: isBeside, painted, shown: shownLines };
  const keyOfLine = (pair: LinePair | undefined) =>
    pair?.old?.old ?? `+${pair?.next?.next}`;

  return (
    <div
      role="group"
      tabIndex={-1}
      aria-label={text.label}
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-code-changes", className)}
      style={
        {
          "--code-digits": digits,
          "--code-letters": letters,
          ...style,
        } as CSSProperties
      }
      data-changes=""
      data-view={isBeside ? "beside" : "stacked"}
      data-wrap={wrap || isBeside || undefined}
      translate="no"
      onCopy={copyCode}
    >
      <ScrollArea
        horizontal
        className="ui-code-changes__scroll"
        viewportClassName="ui-code-changes__view"
      >
        <Steady
          of={[parts, isBeside, wrap, current, seatAt, shown]}
          look={look}
          settle={settle}
        >
          {parts.map((part, index) => {
            if (part.kind === "same")
              return groups[index]?.map(({ pairs, isFar }) => {
                const key = foldOf(pairs);
                return isFar && !opened.includes(key) ? (
                  <Fold
                    key={`fold ${key}`}
                    lines={pairs.length}
                    onOpen={() => setOpened([...opened, key])}
                  />
                ) : (
                  <Chunks key={keyOfLine(pairs[0])} pairs={pairs} {...lines} />
                );
              });
            const change = changes.find(({ id }) => id === part.id);
            if (change === undefined) return null;
            return (
              <Changed
                key={`${part.id} ${part.place}`}
                part={part}
                change={change}
                going={
                  isSettled(change)
                    ? (change.state as "taken" | "left")
                    : undefined
                }
                attempt={attemptOf(change)}
                onAttempt={(at) => {
                  const isLatest = at >= (change.earlier?.length ?? 0);
                  setOwnAttempt(isLatest ? undefined : { id: part.id, at });
                  onAttemptChange?.(isLatest ? undefined : at);
                }}
                hand={
                  current !== part.id || onTake === undefined
                    ? undefined
                    : part.place === Math.min(seatAt, part.places - 1)
                      ? "seat"
                      : "other"
                }
                isLit={lit === part.id}
                actions={actions}
                {...lines}
              />
            );
          })}
        </Steady>
      </ScrollArea>
    </div>
  );
}
