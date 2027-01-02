"use client";

import { Check, X } from "lucide-react";
import { type ComponentProps, Fragment, type ReactNode, useMemo } from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Button } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { differenceOf, type TextPiece } from "./text-difference";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./proposed-change.css";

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
      },
      zh: {
        take: "采纳",
        leave: "保留原文",
        takeAll: "全部采纳",
        leaveAll: "不采纳建议",
        own: "手动编写",
        gone: "删除",
        new: "新增",
      },
      "zh-Hant": {
        take: "採用",
        leave: "保留原樣",
        takeAll: "全部採用",
        leaveAll: "捨棄建議",
        own: "你寫的內容",
        gone: "刪除",
        new: "新增",
      },
      ko: {
        take: "반영",
        leave: "그대로 두기",
        takeAll: "모두 반영",
        leaveAll: "제안 적용 안 함",
        own: "직접 작성",
        gone: "삭제됨",
        new: "추가됨",
      },
      fr: {
        take: "Accepter",
        leave: "Garder tel quel",
        takeAll: "Tout accepter",
        leaveAll: "Écarter les suggestions",
        own: "Écrit par vous",
        gone: "Supprimé",
        new: "Ajouté",
      },
      en: {
        take: "Accept",
        leave: "Keep as is",
        takeAll: "Accept all",
        leaveAll: "Discard suggestions",
        own: "Your edit",
        gone: "Removed",
        new: "Added",
      },
    },
    {},
  );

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
  /** The current passage. Pass an empty string for a newly added passage. */
  readonly before: string;
  /** The passage proposed by the agent. Pass an empty string for a deleted passage. */
  readonly after: string;
  /** The agent's explanation or source for proposing the change. */
  readonly reason?: ReactNode;
  /** Marks a passage edited manually by the user. Exclude it from `onTakeAll` so only its own button can change it. */
  readonly own?: boolean;
  /** Called when the proposed change is accepted. */
  readonly onTake: () => void;
  /** Called when the proposed change is rejected. */
  readonly onLeave: () => void;
  /** Overrides the default label of the accept button. */
  readonly takeLabel?: string;
  /** Overrides the default label of the reject button. */
  readonly leaveLabel?: string;
  /** Overrides the default text for the badge on a manually written passage. */
  readonly ownText?: string;
  /** Custom content shown instead of plain text, such as table rows containing `ChangedText`. */
  readonly children?: ReactNode;
}

// A change the agent proposes, in its place in the text, to be taken or left.
export function ProposedChange({
  before,
  after,
  reason,
  own = false,
  onTake,
  onLeave,
  takeLabel,
  leaveLabel,
  ownText,
  className,
  children,
  ...rest
}: ProposedChangeProps) {
  const text = useChangeText();
  return (
    <div
      role="group"
      {...rest}
      className={classes("ui-proposed-change", className)}
    >
      <div className="ui-proposed-change__text">
        {children ?? <ChangedText before={before} after={after} />}
      </div>
      <div className="ui-proposed-change__foot">
        {(own || reason !== undefined) && (
          <span className="ui-proposed-change__reason">
            {!own && (
              <Icon icon={AgentIcon} size={14} className="ui-line-sign" />
            )}
            <span className="ui-ink-box">
              <span>
                {own && (
                  <span className="ui-proposed-change__own">
                    <Badge tone="warning">{ownText ?? text.own}</Badge>
                  </span>
                )}
                {reason !== undefined && <span>{reason}</span>}
              </span>
            </span>
          </span>
        )}
        <span className="ui-proposed-change__actions ui-button-row">
          <Button
            tone="quiet"
            size="compact"
            leading={<Icon icon={X} size={14} />}
            onClick={onLeave}
          >
            {leaveLabel ?? text.leave}
          </Button>
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={Check} size={14} />}
            onClick={onTake}
          >
            {takeLabel ?? text.take}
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
  /** The user's request, in their own words. */
  readonly title: string;
  /** The remaining unresolved locations, each with an `id` and a name. */
  readonly places: readonly ChangedPlace[];
  /** The resulting summary, such as an updated total. */
  readonly outcome?: string;
  /** Called with the ID of the clicked location to scroll it into view. */
  readonly onPlace?: (id: string) => void;
  /** Called when all changes are accepted. Omit it to hide the button when nothing remains to accept in bulk. */
  readonly onTakeAll?: (() => void) | undefined;
  /** Called when all changes are rejected. */
  readonly onLeaveAll: () => void;
  /** Overrides the default label of the accept-all button. */
  readonly takeAllLabel?: string;
  /** Overrides the default label of the reject-all button. */
  readonly leaveAllLabel?: string;
}

// One wish and everything that follows from it, for a bar that stays in view while the changes are further up.
export function ChangeSummary({
  title,
  places,
  outcome,
  onPlace,
  onTakeAll,
  onLeaveAll,
  takeAllLabel,
  leaveAllLabel,
  className,
  ...rest
}: ChangeSummaryProps) {
  const text = useChangeText();
  return (
    <div
      role="group"
      aria-label={title}
      {...rest}
      className={classes("ui-change-summary", className)}
    >
      <div className="ui-change-summary__text">
        <strong className="ui-change-summary__title">{title}</strong>
        <ul className="ui-change-summary__places">
          {places.map(({ id, label }) => (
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
