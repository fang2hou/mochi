"use client";

import {
  Check,
  ChevronDown,
  ChevronUp,
  type LucideIcon,
  MessageSquareText,
  Minus,
  PencilLine,
  Plus,
  TextCursorInput,
  Undo2,
  X,
} from "lucide-react";
import {
  type ComponentProps,
  Fragment,
  type ReactElement,
  type ReactNode,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Button, IconButton } from "./button";
import {
  type ChangesInText,
  ChangesInTextContext,
  keysOfChange,
} from "./change-in-text";
import { ContentTransition } from "./content-transition";
import { Icon } from "./icon";
import { Input } from "./input";
import { isComposing } from "./is-composing";
import { Shortcut } from "./kbd";
import { type ByLanguage, textIn } from "./locale";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import { presenceProps, usePresence } from "./presence";
import { pressClass } from "./press";
import { differenceOf, type TextPiece } from "./text-difference";
import { TextMorph } from "./text-morph";
import { Textarea } from "./textarea";
import { Tooltip } from "./tooltip";
import { useUiLocale, useUiText } from "./ui-text";
import "./proposed-change.css";
import "./rest-unseen";

export {
  type ChangeForm,
  type ChangeKeyActions,
  changeKeys,
  ChangeSlot,
  type ChangeSlotProps,
  ProposedChanges,
  type ProposedChangesProps,
} from "./change-in-text";

const useChangeText = () =>
  useUiText(
    {
      ja: {
        take: "反映する",
        leave: "元のまま",
        takeAll: "すべて反映",
        leaveAll: "提案を採用しない",
        own: "手入力",
        gone: "削除",
        new: "追加",
        proposed: "変更の提案",
        working: "書き直しています",
        edit: "提案を編集",
        ask: "別の案を頼む",
        why: "どう直しますか？",
        send: "頼む",
        cancel: "やめる",
        takeEdited: "編集した内容を反映",
        elsewhere: "もう1か所も一緒に変わります",
        show: "表示",
        previous: "前の提案",
        next: "次の提案",
        taken: "反映済み",
        left: "元のまま",
        undo: "元に戻す",
      },
      zh: {
        take: "采纳",
        leave: "保留原文",
        takeAll: "全部采纳",
        leaveAll: "不采纳建议",
        own: "手动编写",
        gone: "删除",
        new: "新增",
        proposed: "修改建议",
        working: "正在改写",
        edit: "编辑建议",
        ask: "换一种写法",
        why: "希望怎么改？",
        send: "发送",
        cancel: "取消",
        takeEdited: "采纳编辑后的内容",
        elsewhere: "另一处会一起修改",
        show: "查看",
        previous: "上一条建议",
        next: "下一条建议",
        taken: "已采纳",
        left: "保留原文",
        undo: "撤销",
      },
      "zh-Hant": {
        take: "採用",
        leave: "保留原樣",
        takeAll: "全部採用",
        leaveAll: "捨棄建議",
        own: "你寫的內容",
        gone: "刪除",
        new: "新增",
        proposed: "修改建議",
        working: "正在改寫",
        edit: "編輯建議",
        ask: "換個寫法",
        why: "想怎麼改？",
        send: "傳送",
        cancel: "取消",
        takeEdited: "採用編輯後的內容",
        elsewhere: "另一處會一併修改",
        show: "查看",
        previous: "上一則建議",
        next: "下一則建議",
        taken: "已採用",
        left: "保留原樣",
        undo: "復原",
      },
      ko: {
        take: "반영",
        leave: "그대로 두기",
        takeAll: "모두 반영",
        leaveAll: "제안 적용 안 함",
        own: "직접 작성",
        gone: "삭제됨",
        new: "추가됨",
        proposed: "수정 제안",
        working: "다시 쓰는 중",
        edit: "제안 편집",
        ask: "다른 안 요청",
        why: "어떻게 고칠까요?",
        send: "요청",
        cancel: "취소",
        takeEdited: "편집한 내용 반영",
        elsewhere: "다른 한 곳도 함께 바뀝니다",
        show: "보기",
        previous: "이전 제안",
        next: "다음 제안",
        taken: "반영됨",
        left: "그대로 둠",
        undo: "되돌리기",
      },
      fr: {
        take: "Accepter",
        leave: "Garder tel quel",
        takeAll: "Tout accepter",
        leaveAll: "Écarter les suggestions",
        own: "Écrit par vous",
        gone: "Supprimé",
        new: "Ajouté",
        proposed: "Modification proposée",
        working: "Réécriture en cours",
        edit: "Retoucher la proposition",
        ask: "Demander une autre version",
        why: "Que faut-il changer ?",
        send: "Demander",
        cancel: "Annuler",
        takeEdited: "Accepter ma version",
        elsewhere: "Un autre passage change aussi",
        show: "Voir",
        previous: "Proposition précédente",
        next: "Proposition suivante",
        taken: "Accepté",
        left: "Inchangé",
        undo: "Rétablir",
      },
      en: {
        take: "Accept",
        leave: "Keep as is",
        takeAll: "Accept all",
        leaveAll: "Discard suggestions",
        own: "Your edit",
        gone: "Removed",
        new: "Added",
        proposed: "Proposed change",
        working: "Rewriting",
        edit: "Edit suggestion",
        ask: "Ask for another version",
        why: "What should change?",
        send: "Ask",
        cancel: "Cancel",
        takeEdited: "Accept my version",
        elsewhere: "One other place changes with it",
        show: "Show",
        previous: "Previous change",
        next: "Next change",
        taken: "Accepted",
        left: "Kept",
        undo: "Undo",
      },
    },
    {},
  );

export type ChangeUnit =
  "word" | "sentence" | "paragraph" | "heading" | "value";

type ChangeKind = "both" | "gone" | "new";

const kindOf = (before: string, after: string): ChangeKind => {
  if (before === "") return "new";
  return after === "" ? "gone" : "both";
};

const signs: Readonly<Record<ChangeKind, LucideIcon>> = {
  both: PencilLine,
  gone: Minus,
  new: Plus,
};

interface UnitNames {
  // The button that takes it and the one that leaves it, by what happens to it.
  readonly take: Readonly<Record<ChangeKind, string>>;
  readonly leave: Readonly<Record<ChangeKind, string>>;
}

const names = (
  both: string,
  gone: string,
  added: string,
  keep: string,
  stay: string,
  without: string,
): UnitNames => ({
  take: { both, gone, new: added },
  leave: { both: keep, gone: stay, new: without },
});

// What a button does to what: of the one thing its card is fixed to, and never of all.
const unitNames: ByLanguage<Readonly<Record<ChangeUnit, UnitNames>>> = {
  ja: {
    word: names(
      "この語句に変更",
      "この語句を削除",
      "この語句を追加",
      "元の語句のまま",
      "語句を残す",
      "追加しない",
    ),
    sentence: names(
      "この文に変更",
      "この文を削除",
      "この文を追加",
      "元の文のまま",
      "文を残す",
      "追加しない",
    ),
    paragraph: names(
      "この段落に変更",
      "この段落を削除",
      "この段落を追加",
      "元の段落のまま",
      "段落を残す",
      "追加しない",
    ),
    heading: names(
      "この見出しに変更",
      "この見出しを削除",
      "この見出しを追加",
      "元の見出しのまま",
      "見出しを残す",
      "追加しない",
    ),
    value: names(
      "この値に変更",
      "この値を削除",
      "この値を追加",
      "元の値のまま",
      "値を残す",
      "追加しない",
    ),
  },
  zh: {
    word: names(
      "改用这个词",
      "删除这个词",
      "加入这个词",
      "保留原词",
      "保留这个词",
      "不加入",
    ),
    sentence: names(
      "改用这句话",
      "删除这句话",
      "加入这句话",
      "保留原句",
      "保留这句话",
      "不加入",
    ),
    paragraph: names(
      "改用这一段",
      "删除这一段",
      "加入这一段",
      "保留原段落",
      "保留这一段",
      "不加入",
    ),
    heading: names(
      "改用这个标题",
      "删除这个标题",
      "加入这个标题",
      "保留原标题",
      "保留这个标题",
      "不加入",
    ),
    value: names(
      "改用这个值",
      "删除这个值",
      "填入这个值",
      "保留原值",
      "保留这个值",
      "不填入",
    ),
  },
  "zh-Hant": {
    word: names(
      "改用這個詞",
      "刪除這個詞",
      "加入這個詞",
      "保留原詞",
      "保留這個詞",
      "不加入",
    ),
    sentence: names(
      "改用這句話",
      "刪除這句話",
      "加入這句話",
      "保留原句",
      "保留這句話",
      "不加入",
    ),
    paragraph: names(
      "改用這一段",
      "刪除這一段",
      "加入這一段",
      "保留原段落",
      "保留這一段",
      "不加入",
    ),
    heading: names(
      "改用這個標題",
      "刪除這個標題",
      "加入這個標題",
      "保留原標題",
      "保留這個標題",
      "不加入",
    ),
    value: names(
      "改用這個值",
      "刪除這個值",
      "填入這個值",
      "保留原值",
      "保留這個值",
      "不填入",
    ),
  },
  ko: {
    word: names(
      "이 단어로 변경",
      "이 단어 삭제",
      "이 단어 추가",
      "원래 단어 유지",
      "단어 남기기",
      "추가 안 함",
    ),
    sentence: names(
      "이 문장으로 변경",
      "이 문장 삭제",
      "이 문장 추가",
      "원래 문장 유지",
      "문장 남기기",
      "추가 안 함",
    ),
    paragraph: names(
      "이 단락으로 변경",
      "이 단락 삭제",
      "이 단락 추가",
      "원래 단락 유지",
      "단락 남기기",
      "추가 안 함",
    ),
    heading: names(
      "이 제목으로 변경",
      "이 제목 삭제",
      "이 제목 추가",
      "원래 제목 유지",
      "제목 남기기",
      "추가 안 함",
    ),
    value: names(
      "이 값으로 변경",
      "이 값 삭제",
      "이 값 추가",
      "원래 값 유지",
      "값 남기기",
      "추가 안 함",
    ),
  },
  fr: {
    word: names(
      "Prendre ce mot",
      "Supprimer ce mot",
      "Ajouter ce mot",
      "Garder l’original",
      "Garder ce mot",
      "Ne pas ajouter",
    ),
    sentence: names(
      "Prendre cette phrase",
      "Supprimer cette phrase",
      "Ajouter cette phrase",
      "Garder l’original",
      "Garder cette phrase",
      "Ne pas ajouter",
    ),
    paragraph: names(
      "Prendre ce paragraphe",
      "Supprimer ce paragraphe",
      "Ajouter ce paragraphe",
      "Garder l’original",
      "Garder ce paragraphe",
      "Ne pas ajouter",
    ),
    heading: names(
      "Prendre ce titre",
      "Supprimer ce titre",
      "Ajouter ce titre",
      "Garder l’original",
      "Garder ce titre",
      "Ne pas ajouter",
    ),
    value: names(
      "Prendre cette valeur",
      "Supprimer cette valeur",
      "Ajouter cette valeur",
      "Garder l’original",
      "Garder cette valeur",
      "Ne pas ajouter",
    ),
  },
  en: {
    word: names(
      "Take this word",
      "Remove this word",
      "Add this word",
      "Keep the original",
      "Keep the word",
      "Leave it out",
    ),
    sentence: names(
      "Take this sentence",
      "Remove this sentence",
      "Add this sentence",
      "Keep the original",
      "Keep the sentence",
      "Leave it out",
    ),
    paragraph: names(
      "Take this paragraph",
      "Remove this paragraph",
      "Add this paragraph",
      "Keep the original",
      "Keep the paragraph",
      "Leave it out",
    ),
    heading: names(
      "Take this heading",
      "Remove this heading",
      "Add this heading",
      "Keep the original",
      "Keep the heading",
      "Leave it out",
    ),
    value: names(
      "Take this value",
      "Remove this value",
      "Add this value",
      "Keep the original",
      "Keep the value",
      "Leave it out",
    ),
  },
};

export interface ChangedTextProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The words that go. Empty for a passage that is new. */
  readonly before: string;
  /** The words that come. Empty for a passage that goes. */
  readonly after: string;
  /** Exchanges the text as one and not word by word, for a value such as a date. */
  readonly whole?: boolean;
  /** `both` versions in one, or only the words `before` or `after`, each with what differs marked. */
  readonly show?: "both" | "before" | "after";
}

// Two versions of a passage in one: what goes is struck out, what comes stands beside it.
export function ChangedText({
  before,
  after,
  whole = false,
  show = "both",
  className,
  ...rest
}: ChangedTextProps) {
  const locale = useUiLocale();
  const text = useChangeText();
  const pieces = useMemo(
    (): readonly TextPiece[] =>
      whole && before !== after
        ? [
            { kind: "gone", text: before },
            { kind: "new", text: after },
          ]
        : differenceOf(before, after, locale),
    [before, after, whole, locale],
  );
  const hidden = { both: undefined, before: "new", after: "gone" }[show];
  return (
    <span
      {...rest}
      className={classes("ui-changed-text", className)}
      data-whole={whole || undefined}
    >
      {pieces.map((piece, index) => {
        if (piece.text === "" || piece.kind === hidden) return null;
        if (piece.kind === "same") return <span key={index}>{piece.text}</span>;
        const Piece = piece.kind === "gone" ? "del" : "ins";
        const follows = pieces[index - 1]?.kind === "gone";
        return (
          <Fragment key={index}>
            {follows && show === "both" && " "}
            <Piece>
              <span className="ui-beside-words">
                <span className="ui-spoken">{text[piece.kind]} </span>
              </span>
              {piece.text}
            </Piece>
          </Fragment>
        );
      })}
    </span>
  );
}

export interface ProposedChangeProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** In a `ProposedChanges`, the name by which `current` finds it. Places that belong together have the same. */
  readonly id?: string;
  /** The passage as it is now. Empty for one that is new. */
  readonly before: string;
  /** The passage as the agent proposes it. Empty for one that goes. */
  readonly after: string;
  /** What the passage is, so that the buttons name it, as in “Take this sentence”. */
  readonly unit?: ChangeUnit;
  /** Why the agent proposes it, or what it follows from. */
  readonly reason?: ReactNode;
  /**
   * Marks a passage the user has written by hand. Leave it out of `onTakeAll`, so that only its own button changes it.
   */
  readonly own?: boolean;
  /** `taken` and `left` show the passage as it was decided. */
  readonly state?: "open" | "taken" | "left";
  /** Says that the agent is at work on the passage. It can be read and not be opened. */
  readonly working?: boolean;
  /** Called when the change is taken, with the words of the user where they edited the suggestion. */
  readonly onTake: (edited?: string) => void;
  /** Called when the change is left. */
  readonly onLeave: () => void;
  /** Lets the user edit the suggestion before taking it. Only in a `ProposedChanges`. */
  readonly editable?: boolean;
  /** Called with what should be different, to ask for another version. Only in a `ProposedChanges`. */
  readonly onAskAgain?: (why: string) => void;
  /** Your own words for the button that takes the change. */
  readonly takeLabel?: string;
  /** Your own words for the button that leaves it. */
  readonly leaveLabel?: string;
  /** Your own words for the badge of a passage written by hand. */
  readonly ownText?: string;
  /** In place of the running text, such as the rows of a table with `ChangedText` in them. */
  readonly children?: ReactNode;
}

function useChangeNames({
  before,
  after,
  unit,
  takeLabel,
  leaveLabel,
}: Pick<
  ProposedChangeProps,
  "before" | "after" | "unit" | "takeLabel" | "leaveLabel"
>) {
  const text = useChangeText();
  const own = textIn(unitNames, useUiLocale());
  const kind = kindOf(before, after);
  const named = unit === undefined ? undefined : own[unit];
  return {
    text,
    kind,
    take: takeLabel ?? named?.take[kind] ?? text.take,
    leave: leaveLabel ?? named?.leave[kind] ?? text.leave,
  };
}

interface ReasonProps {
  readonly own: boolean;
  readonly ownText: string;
  readonly children: ReactNode;
}

function Reason({ own, ownText, children }: ReasonProps) {
  if (!own && children === undefined) return null;
  return (
    <span className="ui-proposed-change__reason">
      {!own && <Icon icon={AgentIcon} size={14} className="ui-line-sign" />}
      <span className="ui-ink-box">
        <span>
          {own && (
            <span className="ui-proposed-change__own">
              <Badge tone="warning">{ownText}</Badge>
            </span>
          )}
          {children !== undefined && <span>{children}</span>}
        </span>
      </span>
    </span>
  );
}

// A change the agent proposes, in its place in the text, to be taken or left. By itself it is a card with its words, its
// reason and its buttons; in a `ProposedChanges` it is a mark in the text whose card opens when it is in hand.
export function ProposedChange(props: ProposedChangeProps) {
  const inText = use(ChangesInTextContext);
  return inText === undefined ? (
    <ChangeBlock {...props} />
  ) : (
    <ChangeMark {...props} inText={inText} />
  );
}

function ChangeBlock({
  before,
  after,
  unit,
  reason,
  own = false,
  state = "open",
  working = false,
  onTake,
  onLeave,
  editable: _,
  onAskAgain: __,
  takeLabel,
  leaveLabel,
  ownText,
  className,
  children,
  ...rest
}: ProposedChangeProps) {
  const { text, take, leave } = useChangeNames({
    before,
    after,
    unit,
    takeLabel,
    leaveLabel,
  });
  if (state !== "open")
    return (
      <div {...rest} className={className}>
        {state === "taken" ? after : before}
      </div>
    );
  return (
    <div
      role="group"
      {...rest}
      className={classes("ui-proposed-change ui-lined", className)}
    >
      <div className="ui-proposed-change__text">
        {children ?? <ChangedText before={before} after={after} />}
      </div>
      <div className="ui-proposed-change__foot">
        <Reason own={own} ownText={ownText ?? text.own}>
          {reason}
        </Reason>
        <span className="ui-proposed-change__actions ui-button-row">
          <Button
            tone="quiet"
            size="compact"
            leading={<Icon icon={X} size={14} />}
            disabled={working}
            onClick={onLeave}
          >
            {leave}
          </Button>
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={Check} size={14} />}
            disabled={working}
            onClick={() => onTake()}
          >
            {take}
          </Button>
        </span>
      </div>
    </div>
  );
}

interface ChangeMarkProps extends ProposedChangeProps {
  readonly inText: ChangesInText;
}

function ChangeMark({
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
  inText,
}: ChangeMarkProps) {
  const { text, kind, take, leave } = useChangeNames({
    before,
    after,
    unit,
    takeLabel,
    leaveLabel,
  });
  const seat = useId();
  const [room, setRoom] = useState<HTMLElement | null>(null);
  const { noteStart, hasMarked } = useMarking();
  const isOpen = state === "open";
  const isInHand = isOpen && inText.current === id;
  const isSeat = isInHand && inText.seat === seat;
  const { mounted, closing } = usePresence(isSeat, "--duration-screen");
  const slot = inText.slots.get(id) ?? room;
  const Sign = signs[kind];
  const showsBoth = inText.form === "bar" && isInHand;
  const mark = isOpen ? (
    <span
      role="button"
      tabIndex={0}
      aria-expanded={isInHand}
      aria-disabled={working || undefined}
      className={classes("ui-change-mark ui-content ui-touch", className)}
      contentEditable={false}
      data-change={id}
      data-seat={seat}
      data-kind={kind}
      data-hand={isInHand || undefined}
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
        {showsBoth ? (
          <ChangedText before={before} after={after} />
        ) : kind === "new" ? (
          <span className="ui-change-mark__place">{take}</span>
        ) : isInHand ? (
          <ChangedText before={before} after={after} show="before" />
        ) : (
          before
        )}
      </span>
    </span>
  ) : (
    <span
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
      <span ref={setRoom} className="ui-change-room" contentEditable={false} />
      {mounted &&
        slot !== null &&
        createPortal(
          <ChangeCard
            {...{ before, after, kind, reason, own, editable, onTake, onLeave }}
            {...{ onAskAgain, take, leave, text, closing, inText, seat }}
            id={id}
            ownText={ownText ?? text.own}
          />,
          slot,
        )}
    </>
  );
}

interface ChangeCardProps {
  readonly id: string;
  readonly seat: string;
  readonly before: string;
  readonly after: string;
  readonly kind: ChangeKind;
  readonly reason: ReactNode;
  readonly own: boolean;
  readonly ownText: string;
  readonly editable: boolean;
  readonly onTake: (edited?: string) => void;
  readonly onLeave: () => void;
  readonly onAskAgain: ((why: string) => void) | undefined;
  readonly take: string;
  readonly leave: string;
  readonly text: ReturnType<typeof useChangeText>;
  readonly closing: boolean;
  readonly inText: ChangesInText;
}

function ChangeCard({
  id,
  seat,
  before,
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
}: ChangeCardProps) {
  const [mode, setMode] = useState<"read" | "edit" | "ask">("read");
  const [words, setWords] = useState(after);
  const [why, setWhy] = useState("");
  const [others, setOthers] = useState<readonly string[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const isBar = inText.form === "bar";
  useLayoutEffect(() => {
    const marks = card.current
      ?.closest(".ui-proposed-changes")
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
      ?.closest(".ui-proposed-changes")
      ?.querySelector<HTMLElement>(`[data-seat="${CSS.escape(seat)}"]`)
      ?.focus({ preventScroll: true });
  };
  const ask = () => {
    if (why.trim() !== "") onAskAgain?.(why.trim());
  };
  const [other] = others;
  const reasonLine = (
    <Reason own={own} ownText={ownText}>
      {reason}
    </Reason>
  );
  const tools = (
    <span className="ui-change-card__tools">
      {editable && kind !== "gone" && (
        <IconButton
          label={text.edit}
          size="compact"
          tone="plain"
          onClick={() => setMode("edit")}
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
    <span className="ui-proposed-change__actions ui-button-row">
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
          tone="secondary"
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
    read: isBar ? (
      <div className="ui-change-card__row">
        {reasonLine}
        {together}
        <span className="ui-change-card__end">
          {tools}
          {buttons}
        </span>
      </div>
    ) : (
      <div className="ui-change-card__lines">
        {kind !== "gone" && (
          <div className="ui-change-card__words">
            <ChangedText before={before} after={after} show="after" />
          </div>
        )}
        {reasonLine}
        {together}
        <div className="ui-change-card__foot">
          {tools}
          {buttons}
        </div>
      </div>
    ),
    edit: (
      <div className="ui-change-card__lines">
        <Textarea
          aria-label={text.edit}
          minRows={1}
          value={words}
          onValueChange={setWords}
          onSubmit={(value) => onTake(value.trim())}
        />
        <div className="ui-change-card__foot">
          <span className="ui-proposed-change__actions ui-button-row">
            <Button tone="quiet" size="compact" onClick={close}>
              {text.cancel}
            </Button>
            <Button
              tone="secondary"
              size="compact"
              leading={<Icon icon={Check} size={14} />}
              disabled={words.trim() === ""}
              onClick={() => onTake(words.trim())}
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
          <span className="ui-proposed-change__actions ui-button-row">
            <Button tone="quiet" size="compact" onClick={close}>
              {text.cancel}
            </Button>
            <Button
              tone="secondary"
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
      data-form={mode === "read" ? inText.form : "card"}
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

export interface ChangedPlace {
  readonly id: string;
  readonly label: string;
}

export interface ChangeSummaryProps extends Omit<
  ComponentProps<"div">,
  "title"
> {
  /** What was asked for, in the words of the user, or how many changes there are. */
  readonly title: string;
  /** The places that are still open, in the order of the text, each with its `id` and its name. */
  readonly places: readonly ChangedPlace[];
  /** `card` has a ground of its own, `bar` lies on the ground of the foot or the card it stands in. */
  readonly form?: "card" | "bar";
  /** The id of the change in hand. */
  readonly current?: string | undefined;
  /** Called with the id of the change before or after the one in hand. Without it the buttons to them are not there. */
  readonly onCurrentChange?: (id: string) => void;
  /** What it comes to, such as the new sum. */
  readonly outcome?: string;
  /** Called with the id of the place that was pressed, to bring it into view. A `bar` names the places only with it. */
  readonly onPlace?: (id: string) => void;
  /**
   * Called when all changes are taken. Without it the button is not there, for when nothing is left to take together.
   */
  readonly onTakeAll?: (() => void) | undefined;
  /** Called when all changes are left. */
  readonly onLeaveAll: () => void;
  /** Shows the keys of `changeKeys` in the tooltips. */
  readonly showsKeys?: boolean;
  /** Your own words for the button that takes all changes. */
  readonly takeAllLabel?: string;
  /** Your own words for the button that leaves all changes. */
  readonly leaveAllLabel?: string;
}

// One wish and everything that follows from it. What acts on all changes stands here and never beside a single one.
export function ChangeSummary({
  title,
  places,
  form = "card",
  current,
  onCurrentChange,
  outcome,
  onPlace,
  onTakeAll,
  onLeaveAll,
  showsKeys = false,
  takeAllLabel,
  leaveAllLabel,
  className,
  ...rest
}: ChangeSummaryProps) {
  const text = useChangeText();
  const at = places.findIndex(({ id }) => id === current);
  const showsSteps = onCurrentChange !== undefined;
  const showsPlaces = form === "card" || onPlace !== undefined;
  const step = (by: 1 | -1) => {
    const from = at === -1 && by === -1 ? 0 : at;
    const next = places[(from + by + places.length) % places.length];
    if (next !== undefined) onCurrentChange?.(next.id);
  };
  const stepButton = (by: 1 | -1) => {
    const label = by === 1 ? text.next : text.previous;
    const button = (
      <IconButton
        label={label}
        size="compact"
        tone="plain"
        tooltip={false}
        disabled={places.length === 0}
        focusableWhenDisabled
        onClick={() => step(by)}
      >
        <Icon icon={by === 1 ? ChevronDown : ChevronUp} />
      </IconButton>
    );
    return (
      <Tooltip
        label={label}
        side="top"
        {...(showsKeys && {
          shortcut: (
            <Shortcut
              keys={by === 1 ? keysOfChange.next : keysOfChange.previous}
            />
          ),
        })}
      >
        {button as ReactElement<Record<string, unknown>>}
      </Tooltip>
    );
  };
  return (
    <div
      role="group"
      aria-label={title}
      {...rest}
      className={classes(
        "ui-change-summary",
        form === "card" && "ui-lined",
        className,
      )}
      data-form={form}
      data-steps={showsSteps || undefined}
    >
      {showsSteps && (
        <span className="ui-change-summary__steps">
          {stepButton(-1)}
          <span className="ui-change-summary__count ui-tabular ui-chrome">
            {at === -1 ? "–" : at + 1} / {places.length}
          </span>
          {stepButton(1)}
        </span>
      )}
      <div className="ui-change-summary__text">
        <strong className="ui-change-summary__title">{title}</strong>
        {(showsPlaces || outcome !== undefined) && (
          <ul className="ui-change-summary__places">
            {showsPlaces &&
              places.map(({ id, label }) => (
                <li key={id}>
                  <button
                    type="button"
                    className={`ui-change-summary__place ${pressClass}`}
                    onClick={() => onPlace?.(id)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            {outcome !== undefined && (
              <li className="ui-change-summary__outcome ui-tabular">
                <TextMorph text={outcome} />
              </li>
            )}
          </ul>
        )}
      </div>
      <div className="ui-change-summary__actions ui-button-row">
        <Button tone="quiet" onClick={onLeaveAll}>
          {leaveAllLabel ?? text.leaveAll}
        </Button>
        {onTakeAll !== undefined && (
          <Button tone="primary" onClick={onTakeAll}>
            {takeAllLabel ?? text.takeAll}
          </Button>
        )}
      </div>
    </div>
  );
}

export interface ListedChange extends ChangedPlace {
  // What happens to the passage: it is exchanged, goes or is new.
  readonly kind?: "both" | "gone" | "new";
  readonly state?: "open" | "taken" | "left";
  // Written by the user, so it is taken by itself alone.
  readonly own?: boolean;
}

export interface ChangeListProps extends Omit<
  ComponentProps<"ul">,
  "children"
> {
  /** All changes in the order of the text, also those that have been decided. */
  readonly changes: readonly ListedChange[];
  /** The id of the change in hand. */
  readonly current?: string | undefined;
  /** The id of the change that is lit, such as the one under the pointer in the text. */
  readonly lit?: string | undefined;
  /** Called with the id of the open change that was pressed. */
  readonly onPlace: (id: string) => void;
  /** Called with the id of the change the pointer rests on, or `undefined` once it has left. */
  readonly onPoint?: (id: string | undefined) => void;
  /** Called with the id of a decided change to open it again. Without it the button is not there. */
  readonly onUndo?: (id: string) => void;
}

// The changes by name, for the panel beside the text. A row and its mark in the text light up together.
export function ChangeList({
  changes,
  current,
  lit,
  onPlace,
  onPoint,
  onUndo,
  className,
  ...rest
}: ChangeListProps) {
  const text = useChangeText();
  return (
    <ul {...rest} className={classes("ui-change-list", className)}>
      {changes.map(
        ({ id, label, kind = "both", state = "open", own = false }) => {
          const isOpen = state === "open";
          return (
            <li
              key={id}
              className="ui-change-list__row"
              data-state={state}
              data-hand={(isOpen && current === id) || undefined}
              data-lit={(isOpen && lit === id) || undefined}
              onPointerEnter={({ pointerType }) => {
                if (isOpen && pointerType === "mouse") onPoint?.(id);
              }}
              onPointerLeave={() => onPoint?.(undefined)}
            >
              <button
                type="button"
                className="ui-change-list__place ui-touch"
                aria-current={(isOpen && current === id) || undefined}
                disabled={!isOpen}
                onClick={() => onPlace(id)}
              >
                <span className="ui-change-list__sign">
                  <Icon
                    icon={isOpen ? signs[kind] : state === "taken" ? Check : X}
                    size={14}
                  />
                </span>
                <span className="ui-change-list__label">{label}</span>
                {(own || !isOpen) && (
                  <span className="ui-change-list__state">
                    {isOpen ? text.own : text[state]}
                  </span>
                )}
              </button>
              {!isOpen && onUndo !== undefined && (
                <IconButton
                  label={`${text.undo}: ${label}`}
                  tooltip={false}
                  size="compact"
                  tone="plain"
                  className="ui-change-list__undo"
                  onClick={() => onUndo(id)}
                >
                  <Icon icon={Undo2} size={14} />
                </IconButton>
              )}
            </li>
          );
        },
      )}
    </ul>
  );
}
