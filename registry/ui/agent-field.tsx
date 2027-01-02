"use client";

import { Check, Undo2, X } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Button } from "./button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { Input } from "./input";
import { DescriptionList, InlineMeta } from "./metadata";
import { still } from "./glide";
import { differencesOf, groupsOf, widthOf } from "./number-groups";
import { classes } from "./part";
import { tokenMs } from "./presence";
import { pressClass } from "./press";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import "./agent-field.css";

const lookMs = 60;
const mostLooks = 16;

export interface Reading {
  readonly value: string;
  // What this choice means or what is known of it, in a few words.
  readonly note?: string;
  // Where it is written.
  readonly source?: string;
  // Whether the note speaks for it or against it: a check or a cross stands before the note.
  readonly fits?: boolean;
}

export interface AgentFieldProps extends Omit<
  ComponentProps<"div">,
  "children" | "ref"
> {
  /** The field label, such as “Invoice number”. */
  readonly label: string;
  /** The value extracted by the agent, or an empty string if none was found. */
  readonly value: string;
  /** The user-provided replacement value. */
  readonly correction?: string;
  /**
   * A one- or two-sentence prompt explaining why review is needed. By default, the agent is confident and the field
   * stays unflagged.
   */
  readonly asks?: string;
  /** Overrides the default text for the review badge, such as “Changed”. */
  readonly flag?: string;
  /** The source reference showing the document and location where the value was found. */
  readonly source?: ReactNode;
  /** The previous value before the agent modified it. */
  readonly before?: string;
  /** Candidate values ranked from most to least likely when the agent is uncertain; pressing one selects it. */
  readonly readings?: readonly Reading[];
  /** Hides the free-text input when only one of the `readings` can be valid. */
  readonly onlyReadings?: boolean;
  /** Marks the value as reviewed, clearing the prompt state and showing a checkmark. */
  readonly checked?: boolean;
  /**
   * Called when the user confirms the value, passing `correction` if edited. Omit it to keep the field non-interactive.
   */
  readonly onCheck?: (correction: string | undefined) => void;
  /** Called when the user undoes their review, clearing the confirmation and any correction. */
  readonly onReopen?: () => void;
  /** The controlled open state. Stays closed if `onCheck` is omitted. */
  readonly open?: boolean;
  /** Opens it initially when uncontrolled. */
  readonly defaultOpen?: boolean;
  /** Called with the next open state when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /** Moves focus to the first action button on open. Use it when the previous field has just been reviewed. */
  readonly takesFocus?: boolean;
  /** Called with `true` while hovered or focused so its corresponding `place` can be highlighted in `DocumentView`. */
  readonly onPoint?: (pointed: boolean) => void;
  /** Overrides the default label of the button that accepts the value as is. */
  readonly acceptLabel?: string;
  /** Overrides the default label of the save correction button. */
  readonly saveLabel?: string;
  /** Overrides the default label of the button that undoes the review. */
  readonly reopenLabel?: string;
}

// Its groups stand apart by a margin, so a number is copied without spaces.
function Written({ text }: { readonly text: string }) {
  const groups = groupsOf(text);
  if (groups.length === 1) return <TextMorph text={text} />;
  return (
    <span>
      {groups.map((group, at) => (
        <TextMorph key={at} className="ui-agent-field__group" text={group} />
      ))}
    </span>
  );
}

interface ComparedProps {
  readonly text: string;
  readonly differences: ReadonlySet<number>;
}

function Compared({ text, differences }: ComparedProps) {
  let place = -1;
  return (
    <span>
      {groupsOf(text).map((group, at) => (
        <span key={at} className="ui-agent-field__group">
          {differences.size === 0
            ? group
            : [...group].map((letter, index) => {
                if (letter !== " ") place += 1;
                return letter !== " " && differences.has(place) ? (
                  <mark key={index} className="ui-agent-field__difference">
                    {letter}
                  </mark>
                ) : (
                  letter
                );
              })}
        </span>
      ))}
    </span>
  );
}

interface ReadingsProps {
  readonly readings: readonly Reading[];
  readonly onTake: (value: string) => void;
}

// Values that part in a digit stand below each other, place under place. Others stand side by side where all have room.
function Readings({ readings, onTake }: ReadingsProps) {
  const differences = differencesOf(readings.map(({ value }) => value));
  const widest = (textOf: (reading: Reading) => string) =>
    Math.max(...readings.map((reading) => widthOf(textOf(reading))));
  return (
    <div
      className="ui-agent-field__readings"
      data-compared={differences.size > 0 || undefined}
      style={
        {
          "--readings": readings.length,
          "--reading-value": widest(({ value }) => value),
          "--reading-note": widest(
            ({ note = "", source = "", fits }) =>
              `${note}${source}${fits === undefined ? "" : "——"}`,
          ),
        } as CSSProperties
      }
    >
      {readings.map(({ value, note, source, fits }) => {
        const known = [note, source].filter((each) => each !== undefined);
        return (
          <Button
            key={value}
            tone="ghost"
            className="ui-agent-field__reading"
            onClick={() => onTake(value)}
          >
            <Compared text={value} differences={differences} />
            {known.length > 0 && (
              <span className="ui-agent-field__note" data-fits={fits}>
                {fits !== undefined && (
                  <Icon
                    icon={fits ? Check : X}
                    size={14}
                    className="ui-line-sign"
                  />
                )}
                <InlineMeta uniform items={known} />
              </span>
            )}
          </Button>
        );
      })}
    </div>
  );
}

// One value that an agent filled in. It is one quiet line, and opens for whoever wants to know where it comes from, to
// accept it or to put it right.
export function AgentField({
  label,
  value,
  correction,
  asks,
  flag,
  source,
  before,
  readings = [],
  onlyReadings = false,
  checked = false,
  onCheck,
  onReopen,
  open,
  defaultOpen = false,
  onOpenChange,
  takesFocus = false,
  onPoint,
  acceptLabel,
  saveLabel,
  reopenLabel,
  className,
  ...rest
}: AgentFieldProps) {
  const text = useUiText(
    {
      ja: {
        flag: "要確認",
        checked: "確認済み",
        corrected: "修正済み",
        empty: "未入力",
        source: "抽出元",
        before: "変更前",
        filled: "自動入力された内容",
        accept: "確定",
        save: "保存",
        other: "別の値を入力",
        reopen: "確認を取り消す",
      },
      zh: {
        flag: "待核对",
        checked: "已核对",
        corrected: "已修改",
        empty: "未填写",
        source: "来源",
        before: "修改前",
        filled: "AI 填写的内容",
        accept: "确认",
        save: "保存",
        other: "输入其他内容",
        reopen: "撤销确认",
      },
      "zh-Hant": {
        flag: "待確認",
        checked: "已確認",
        corrected: "已修正",
        empty: "未填寫",
        source: "來源",
        before: "原先的內容",
        filled: "AI 填入的內容",
        accept: "採用",
        save: "儲存",
        other: "輸入其他內容",
        reopen: "取消確認",
      },
      ko: {
        flag: "확인 필요",
        checked: "확인됨",
        corrected: "수정됨",
        empty: "비어 있음",
        source: "출처",
        before: "기존 정보",
        filled: "AI가 입력한 내용",
        accept: "확인",
        save: "저장",
        other: "직접 입력",
        reopen: "확인 취소",
      },
      fr: {
        flag: "À vérifier",
        checked: "Vérifié",
        corrected: "Corrigé",
        empty: "Non renseigné",
        source: "Source",
        before: "Valeur précédente",
        filled: "Saisi automatiquement",
        accept: "Valider",
        save: "Enregistrer",
        other: "Saisir une autre valeur",
        reopen: "Annuler la validation",
      },
      en: {
        flag: "Check",
        checked: "Checked",
        corrected: "Corrected",
        empty: "Empty",
        source: "Source",
        before: "Previous value",
        filled: "Filled in by AI",
        accept: "Accept",
        save: "Save",
        other: "Enter another value",
        reopen: "Undo confirmation",
      },
    },
    { flag, accept: acceptLabel, save: saveLabel, reopen: reopenLabel },
  );
  const shown = correction ?? value;
  const hasReadings = readings.length > 0 && !checked;
  const asksNow = asks !== undefined && !checked;
  // With readings to choose from the field is for anything else and begins empty.
  const begins = hasReadings ? "" : shown;
  const [draft, setDraft] = useState(begins);
  const [last, setLast] = useState(begins);
  if (begins !== last) {
    setLast(begins);
    setDraft(begins);
  }
  const written = draft.trim();
  const isChanged = written !== "" && written !== shown;
  const isCorrected = correction !== undefined && correction !== value;
  const [first] = useState(checked);
  const [own, setOwn] = useState(defaultOpen);
  const isOpen = onCheck !== undefined && (open ?? own);
  const labelId = useId();
  const field = useRef<HTMLDivElement>(null);
  const actions = useRef<HTMLDivElement>(null);
  const change = (next: boolean) => {
    setOwn(next);
    onOpenChange?.(next);
  };
  const check = (next: string) => {
    setOwn(false);
    onCheck?.(next === value ? undefined : next);
  };

  useEffect(() => {
    if (!isOpen || !takesFocus) return undefined;
    actions.current
      ?.querySelector<HTMLElement>("button:not([disabled])")
      ?.focus({ preventScroll: true });
    // Its place is known once it and what is around it stand still: a conversation may be on its way to its end.
    let timer = 0;
    let looks = 0;
    let last = Number.NaN;
    const look = () => {
      const top = field.current?.getBoundingClientRect().top ?? 0;
      looks += 1;
      if (Math.abs(top - last) < 1 || looks > mostLooks)
        field.current?.scrollIntoView({
          block: "nearest",
          behavior: still() ? "instant" : "smooth",
        });
      else timer = window.setTimeout(look, lookMs);
      last = top;
    };
    timer = window.setTimeout(look, tokenMs("--duration-screen", document));
    return () => window.clearTimeout(timer);
  }, [isOpen, takesFocus]);

  const facts = [
    ...(isCorrected ? [[text.filled, value] as const] : []),
    ...(before === undefined ? [] : [[text.before, before] as const]),
    ...(source === undefined ? [] : [[text.source, source] as const]),
  ];
  const line = (
    <span className="ui-agent-field__text ui-ink-box">
      <span>
        <span id={labelId} className="ui-agent-field__name">
          {label}
        </span>
        <span className="ui-agent-field__state">
          {asksNow ? (
            <Badge tone={isOpen ? "info" : "neutral"} size="row">
              {text.flag}
            </Badge>
          ) : checked ? (
            <>
              <span className="ui-spoken">
                {isCorrected ? text.corrected : text.checked}
              </span>
              {first ? <Icon icon={Check} /> : <DrawnCheck size={16} />}
            </>
          ) : null}
        </span>{" "}
        <span className="ui-agent-field__value ui-typed">
          {shown === "" ? (
            <span className="ui-agent-field__empty">{text.empty}</span>
          ) : (
            <Written text={shown} />
          )}
        </span>
      </span>
    </span>
  );
  return (
    <div
      {...rest}
      ref={field}
      className={classes("ui-agent-field", className)}
      data-state={checked ? "checked" : asksNow ? "open" : "sure"}
      data-shown={isOpen || undefined}
      data-asking={(isOpen && asksNow) || undefined}
      // Not on entering: a field that scrolls in under a resting pointer is not pointed at.
      onPointerMove={onPoint && (() => onPoint(true))}
      onPointerLeave={onPoint && (() => onPoint(false))}
    >
      {onCheck === undefined ? (
        <div className="ui-agent-field__line ui-holder">{line}</div>
      ) : (
        <Collapsible open={isOpen} onOpenChange={change}>
          <CollapsibleTrigger
            render={
              <button
                type="button"
                className={`ui-agent-field__line ui-holder ${pressClass}`}
              />
            }
          >
            {line}
          </CollapsibleTrigger>
          <CollapsiblePanel className="ui-agent-field__panel">
            <div
              className="ui-agent-field__body"
              role="group"
              aria-labelledby={labelId}
            >
              {asksNow && (
                <p className="ui-agent-field__asks">
                  <Icon icon={AgentIcon} size={14} className="ui-line-sign" />
                  <span className="ui-ink-box">
                    <span>{asks}</span>
                  </span>
                </p>
              )}
              {facts.length > 0 && <DescriptionList items={facts} />}
              <div ref={actions} className="ui-agent-field__actions">
                {hasReadings && <Readings readings={readings} onTake={check} />}
                {!(onlyReadings && hasReadings) && (
                  <div className="ui-agent-field__own">
                    {!onlyReadings && (
                      <Input
                        autoComplete="off"
                        aria-label={hasReadings ? text.other : label}
                        placeholder={hasReadings ? text.other : undefined}
                        value={draft}
                        onValueChange={setDraft}
                        onEnter={() => {
                          if (written !== "") check(written);
                        }}
                      />
                    )}
                    {checked && !isChanged ? (
                      onReopen !== undefined && (
                        <Button
                          tone="secondary"
                          leading={<Icon icon={Undo2} />}
                          onClick={onReopen}
                        >
                          {text.reopen}
                        </Button>
                      )
                    ) : (
                      <Button
                        tone={written === "" ? "secondary" : "primary"}
                        disabled={written === ""}
                        onClick={() => check(written)}
                      >
                        {isChanged || hasReadings ? text.save : text.accept}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      )}
    </div>
  );
}
