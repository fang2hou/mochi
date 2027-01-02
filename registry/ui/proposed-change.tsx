"use client";

import {
  Check,
  ChevronDown,
  ChevronUp,
  type LucideIcon,
  Minus,
  PencilLine,
  Plus,
  Undo2,
  X,
} from "lucide-react";
import {
  type ComponentProps,
  Fragment,
  type ReactElement,
  type ReactNode,
  use,
  useMemo,
} from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Button, IconButton } from "./button";
import { ChangesInTextContext, keysOfChange } from "./change-context";
import { Icon } from "./icon";
import { Shortcut } from "./kbd";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { pressClass } from "./press";
import { differenceOf, type TextPiece } from "./text-difference";
import { TextMorph } from "./text-morph";
import { Tooltip } from "./tooltip";
import { useUiLocale, useUiText } from "./ui-text";
import "./proposed-change.css";

export const useChangeText = () =>
  useUiText(
    {
      ja: {
        take: "反映する",
        leave: "元のまま",
        takeAll: "すべて反映",
        all: "まとめて決める",
        back: "戻る",
        done: "すべて確認しました",
        leaveAll: "提案を採用しない",
        own: "手入力",
        apart: "手入力のため、個別に反映します",
        gone: "削除",
        new: "追加",
        here: "ここに追加",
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
        all: "统一处理",
        back: "返回",
        done: "已全部处理",
        leaveAll: "不采纳建议",
        own: "手动编写",
        apart: "手动编写，需单独确认",
        gone: "删除",
        new: "新增",
        here: "在这里加入",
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
        all: "一次處理全部",
        back: "返回",
        done: "已全部處理",
        leaveAll: "捨棄建議",
        own: "你寫的內容",
        apart: "你寫的內容，需個別確認",
        gone: "刪除",
        new: "新增",
        here: "在這裡加入",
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
        all: "한꺼번에 결정",
        back: "돌아가기",
        done: "모두 확인했습니다",
        leaveAll: "제안 적용 안 함",
        own: "직접 작성",
        apart: "직접 작성한 내용이라 따로 확인합니다",
        gone: "삭제됨",
        new: "추가됨",
        here: "여기에 추가",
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
        all: "Tout décider d’un coup",
        back: "Retour",
        done: "Tout est traité",
        leaveAll: "Écarter les suggestions",
        own: "Écrit par vous",
        apart: "Écrit par vous, à valider à part",
        gone: "Supprimé",
        new: "Ajouté",
        here: "À ajouter ici",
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
        all: "Decide on all",
        back: "Back",
        done: "All changes reviewed",
        leaveAll: "Discard suggestions",
        own: "Your edit",
        apart: "Your edit, to accept on its own",
        gone: "Removed",
        new: "Added",
        here: "Add here",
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

export type ChangeKind = "both" | "gone" | "new";

const kindOf = (before: string, after: string): ChangeKind => {
  if (before === "") return "new";
  return after === "" ? "gone" : "both";
};

export const changeSigns: Readonly<Record<ChangeKind, LucideIcon>> = {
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
      "この語に変更",
      "この語を削除",
      "この語を追加",
      "元の語のまま",
      "語を残す",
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
  /** The removed text. Pass an empty string for newly added passages. */
  readonly before: string;
  /** The added text. Pass an empty string for deleted passages. */
  readonly after: string;
  /** Replaces the text as a single block instead of word by word. Use it for atomic values such as dates. */
  readonly whole?: boolean;
}

// Two versions of a passage in one: what goes is struck out, what comes stands beside it.
export function ChangedText({
  before,
  after,
  whole = false,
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
  return (
    <span
      {...rest}
      className={classes("ui-changed-text", className)}
      data-whole={whole || undefined}
    >
      {pieces.map((piece, index) => {
        if (piece.text === "") return null;
        if (piece.kind === "same") return <span key={index}>{piece.text}</span>;
        const Piece = piece.kind === "gone" ? "del" : "ins";
        const follows = pieces[index - 1]?.kind === "gone";
        return (
          <Fragment key={index}>
            {follows && " "}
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
  /** Identifies the change for `current` inside `ProposedChanges`. Places that change together share the same ID. */
  readonly id?: string;
  /** The current passage. Pass an empty string for a newly added passage. */
  readonly before: string;
  /** The passage proposed by the agent. Pass an empty string for a deleted passage. */
  readonly after: string;
  /** The kind of passage, used to label the buttons, such as “Take this sentence”. */
  readonly unit?: ChangeUnit;
  /** The agent's explanation or source for proposing the change. */
  readonly reason?: ReactNode;
  /** Marks a passage edited manually by the user. Exclude it from `onTakeAll` so only its own button can change it. */
  readonly own?: boolean;
  /** `taken` and `left` show the passage as it was resolved. */
  readonly state?: "open" | "taken" | "left";
  /** Indicates that the agent is rewriting the passage. It stays readable but cannot be opened. */
  readonly working?: boolean;
  /** Called when the proposed change is accepted, with the user's version if they edited the suggestion. */
  readonly onTake: (edited?: string) => void;
  /** Called when the proposed change is rejected. */
  readonly onLeave: () => void;
  /** Lets the user edit the suggestion before accepting it. Only works inside `ProposedChanges`. */
  readonly editable?: boolean;
  /** Called with the user's instructions when they ask for another version. Only works inside `ProposedChanges`. */
  readonly onAskAgain?: (why: string) => void;
  /** Overrides the default label of the accept button. */
  readonly takeLabel?: string;
  /** Overrides the default label of the reject button. */
  readonly leaveLabel?: string;
  /** Overrides the default text for the badge on a manually written passage. */
  readonly ownText?: string;
  /** Custom content shown instead of plain text, such as table rows containing `ChangedText`. */
  readonly children?: ReactNode;
}

export function useChangeNames({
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

export interface ChangeReasonProps {
  /** Shows the badge for text written by the user instead of the agent icon. */
  readonly own: boolean;
  /** The text of that badge. */
  readonly ownText: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** The agent's explanation or source for proposing the change. */
  readonly children: ReactNode;
}

// The reason of a change, with the sign of whom its words come from.
export function ChangeReason({
  own,
  ownText,
  className,
  children,
}: ChangeReasonProps) {
  if (!own && children === undefined) return null;
  return (
    <span className={classes("ui-proposed-change__reason", className)}>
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
  const Shown = use(ChangesInTextContext)?.Mark ?? ChangeBlock;
  return <Shown {...props} />;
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
        <ChangeReason own={own} ownText={ownText ?? text.own}>
          {reason}
        </ChangeReason>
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

export interface ChangedPlace {
  readonly id: string;
  readonly label: string;
}

export interface ChangeSummaryProps extends Omit<
  ComponentProps<"div">,
  "title"
> {
  /** The user's request in their own words, or the number of changes. With `onCurrentChange`, the position of the active change replaces it. */
  readonly title: string;
  /** The remaining unresolved locations in text order, each with an `id` and a name. */
  readonly places: readonly ChangedPlace[];
  /** `card` has its own background and border. `bar` uses the background of the surrounding footer or card. */
  readonly form?: "card" | "bar";
  /** The ID of the active change. */
  readonly current?: string | undefined;
  /** Called with the ID of the previous or next change. Omit it to hide the navigation buttons. */
  readonly onCurrentChange?: (id: string) => void;
  /** The resulting summary, such as an updated total. */
  readonly outcome?: string;
  /** Called with the ID of the clicked location to scroll it into view. A `bar` lists the locations only when this is set. */
  readonly onPlace?: (id: string) => void;
  /** Called when all changes are accepted. Omit it to hide the button when nothing remains to accept in bulk. */
  readonly onTakeAll?: (() => void) | undefined;
  /** Called when all changes are rejected. */
  readonly onLeaveAll: () => void;
  /** Shows the `changeKeys` shortcuts in tooltips. */
  readonly showsKeys?: boolean;
  /** Overrides the default label of the accept-all button. */
  readonly takeAllLabel?: string;
  /** Overrides the default label of the reject-all button. */
  readonly leaveAllLabel?: string;
}

export interface ChangeStepsProps {
  /** The remaining unresolved locations in text order, each with an `id` and a name. */
  readonly places: readonly ChangedPlace[];
  /** The ID of the active change. */
  readonly current: string | undefined;
  /** Called with the ID of the previous or next change. */
  readonly onCurrentChange: (id: string) => void;
  /** Shows the `changeKeys` shortcuts in tooltips. */
  readonly showsKeys: boolean;
  /** Button size, such as `small` or `compact`. */
  readonly size?: "small" | "compact";
}

// The arrows through the changes of a text, round and round.
export function ChangeSteps({
  places,
  current,
  onCurrentChange,
  showsKeys,
  size = "compact",
}: ChangeStepsProps) {
  const text = useChangeText();
  const at = places.findIndex(({ id }) => id === current);
  const step = (by: 1 | -1) => {
    const from = at === -1 && by === -1 ? 0 : at;
    const next = places[(from + by + places.length) % places.length];
    if (next !== undefined) onCurrentChange(next.id);
  };
  const stepButton = (by: 1 | -1) => {
    const label = by === 1 ? text.next : text.previous;
    const button = (
      <IconButton
        label={label}
        size={size}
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
    <span className="ui-change-steps">
      {stepButton(-1)}
      {stepButton(1)}
    </span>
  );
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
        <ChangeSteps {...{ places, current, onCurrentChange, showsKeys }} />
      )}
      <div className="ui-change-summary__text">
        <strong className="ui-change-summary__title ui-tabular">
          {showsSteps ? (
            <TextMorph
              text={at === -1 ? title : `${at + 1} / ${places.length}`}
            />
          ) : (
            title
          )}
        </strong>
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
          <Button tone={at === -1 ? "primary" : "quiet"} onClick={onTakeAll}>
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
  /** All changes in text order, including resolved ones. */
  readonly changes: readonly ListedChange[];
  /** The ID of the active change. */
  readonly current?: string | undefined;
  /** The ID of the highlighted change, such as the one hovered in the text. */
  readonly lit?: string | undefined;
  /** Called with the ID of the clicked open change. */
  readonly onPlace: (id: string) => void;
  /** Called with the ID of the change under the pointer, or `undefined` when the pointer leaves. */
  readonly onPoint?: (id: string | undefined) => void;
  /** Called with the ID of a resolved change to reopen it. Omit it to hide the button. */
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
                    icon={
                      isOpen ? changeSigns[kind] : state === "taken" ? Check : X
                    }
                    size={14}
                  />
                </span>
                <span className="ui-change-list__label">
                  {label}
                  {own && isOpen && (
                    <span className="ui-change-list__note">{text.apart}</span>
                  )}
                </span>
                {!isOpen && (
                  <span className="ui-change-list__state">{text[state]}</span>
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
