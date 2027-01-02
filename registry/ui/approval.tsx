"use client";

import { Ban } from "lucide-react";
import {
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { Button } from "./button";
import { sendsMessage } from "./composer-keys";
import { ContentTransition } from "./content-transition";
import { DescriptionList, InlineMeta } from "./metadata";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { Textarea } from "./textarea";
import { watchSize } from "./together";
import { useUiText } from "./ui-text";
import "./approval.css";

export type Decision = "allowed" | "always" | "refused";

export interface ApprovalProps extends Omit<ComponentProps<"section">, "role"> {
  /** A single sentence describing the action the agent wants to take. */
  readonly request: string;
  /** Key-value pairs providing essential context for the decision, such as recipient, count, or time. */
  readonly facts?: readonly (readonly [name: string, value: ReactNode])[];
  /** Additional detail below the facts, such as a `CodeCommand` or email draft. */
  readonly children?: ReactNode;
  /** The controlled decision state. By default, the component manages the decision internally. */
  readonly decision?: Decision;
  /** Called with the user's decision and any accompanying `words` so both can be forwarded to the agent. */
  readonly onDecide?: (decision: Decision, words?: string) => void;
  /** The user's accompanying note when `decision` is controlled. */
  readonly reply?: string;
  /** Hides the free-text reply input. Use it for simple binary prompts such as consent requests. */
  readonly hideReply?: boolean;
  /** Adds an option to permanently allow similar actions without prompting again. */
  readonly allowAlways?: boolean;
  /** Attribution details showing who decided and when, displayed beside the outcome. */
  readonly decidedBy?: readonly ReactNode[];
  /** Overrides the default label of the allow-once button. */
  readonly allowLabel?: string;
  /** Overrides the default label of the always-allow button. */
  readonly alwaysLabel?: string;
  /** Overrides the default label of the refuse button. */
  readonly refuseLabel?: string;
  /** The label for the text input where the user specifies alternative instructions. */
  readonly insteadLabel?: string;
  /** Placeholder text for the alternative instructions input. Defaults to `insteadLabel`. */
  readonly insteadPlaceholder?: string;
  /** Overrides the default text for the status line after allowing once. */
  readonly allowedText?: string;
  /** Overrides the default text for the status line after always allowing. */
  readonly alwaysText?: string;
  /** Overrides the default text for the status line after refusing. */
  readonly refusedText?: string;
}

const px = (value: string) => Number.parseFloat(value) || 0;

// Whether the buttons stand below each other, since side by side a name would be cut.
function isTooNarrow(row: HTMLElement): boolean {
  const room = row.parentElement?.clientWidth ?? 0;
  if (room === 0) return false;
  const buttons = [...row.children];
  const wanted = buttons.reduce((sum, button) => {
    const style = getComputedStyle(button);
    const name = button.querySelector(".ui-shortened");
    return (
      sum +
      px(style.paddingLeft) +
      px(style.paddingRight) +
      px(style.borderLeftWidth) +
      px(style.borderRightWidth) +
      (name?.scrollWidth ?? 0)
    );
  }, 0);
  const gaps = px(getComputedStyle(row).rowGap) * (buttons.length - 1);
  return wanted + gaps > room;
}

export function Approval({
  request,
  facts = [],
  children,
  decision,
  onDecide,
  reply,
  hideReply = false,
  allowAlways = false,
  decidedBy = [],
  allowLabel,
  alwaysLabel,
  refuseLabel,
  insteadLabel,
  insteadPlaceholder,
  allowedText,
  alwaysText,
  refusedText,
  className,
  ...rest
}: ApprovalProps) {
  const text = useUiText(
    {
      ja: {
        asks: "次の操作を許可するか確認してください。",
        allow: "許可",
        always: "常に許可",
        refuse: "許可しない",
        instead: "代わりにしてほしいこと（任意）",
        hint: "別の指示を入力",
        allowed: "許可しました",
        alwaysAllowed: "今後も許可します",
        refused: "許可しませんでした",
      },
      zh: {
        asks: "请选择是否允许以下操作。",
        allow: "允许",
        always: "始终允许",
        refuse: "不允许",
        instead: "希望改怎么做？（选填）",
        hint: "输入其他要求（选填）",
        allowed: "已允许",
        alwaysAllowed: "已设为始终允许",
        refused: "未允许",
      },
      "zh-Hant": {
        asks: "請選擇是否允許以下操作。",
        allow: "允許",
        always: "一律允許",
        refuse: "不允許",
        instead: "希望改怎麼做？（選填）",
        hint: "輸入其他要求（選填）",
        allowed: "已允許",
        alwaysAllowed: "已設為一律允許",
        refused: "未允許",
      },
      ko: {
        asks: "다음 작업을 허용할지 선택해 주세요.",
        allow: "허용",
        always: "항상 허용",
        refuse: "허용 안 함",
        instead: "대신 할 일(선택)",
        hint: "원하는 진행 방식 입력",
        allowed: "허용했습니다",
        alwaysAllowed: "항상 허용했습니다",
        refused: "허용하지 않았습니다",
      },
      fr: {
        asks: "Autorisation requise.",
        allow: "Autoriser",
        always: "Toujours autoriser",
        refuse: "Refuser",
        instead: "Autre demande (facultatif)",
        hint: "Que faire à la place (facultatif)",
        allowed: "Action autorisée",
        alwaysAllowed: "Toujours autorisée",
        refused: "Action refusée",
      },
      en: {
        asks: "Choose whether to allow this action.",
        allow: "Allow",
        always: "Always allow",
        refuse: "Don’t allow",
        instead: "What should happen instead? (optional)",
        hint: "Enter another request",
        allowed: "Allowed",
        alwaysAllowed: "Always allowed",
        refused: "Not allowed",
      },
    },
    {
      allow: allowLabel,
      always: alwaysLabel,
      refuse: refuseLabel,
      instead: insteadLabel,
      hint: insteadPlaceholder ?? insteadLabel,
      allowed: allowedText,
      alwaysAllowed: alwaysText,
      refused: refusedText,
    },
  );
  const [own, setOwn] = useState<Decision>();
  const [draft, setDraft] = useState("");
  const [keyed, setKeyed] = useState(false);
  const decided = decision ?? own;
  const written = draft.trim() === "" ? undefined : draft.trim();
  const said =
    decided === undefined
      ? undefined
      : (reply ?? (own === undefined ? undefined : written));
  // An answer from before needs no room for buttons and is not drawn anew.
  const [first] = useState(decided);
  const requestId = useId();
  const result = useRef<HTMLParagraphElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [isStacked, setStacked] = useState(false);
  const pressed = useRef(false);

  const { region, announce } = useAnnouncement();
  const waits = decided === undefined;
  useEffect(() => {
    if (waits) announce(`${text.asks} ${request}`);
  }, [waits, announce, text.asks, request]);
  // The buttons are gone with the answer; the focus goes on to what was decided, which is read out by that.
  useEffect(() => {
    if (decided === undefined || !pressed.current) return;
    pressed.current = false;
    result.current?.focus();
  }, [decided]);

  useLayoutEffect(() => {
    const buttons = row.current;
    if (buttons === null) return undefined;
    const measure = () => {
      const next = isTooNarrow(buttons);
      return () => {
        setStacked(next);
        return undefined;
      };
    };
    measure()();
    const watch = watchSize(measure);
    if (buttons.parentElement !== null) watch.observe(buttons.parentElement);
    for (const name of buttons.querySelectorAll(".ui-shortened"))
      watch.observe(name);
    return () => watch.disconnect();
  }, [allowAlways, text.refuse, text.always, text.allow]);

  const decide = (next: Decision, byKey: boolean) => {
    pressed.current = true;
    setKeyed(byKey);
    setOwn(next);
    onDecide?.(next, written);
  };
  // A press by key counts no clicks.
  const decideOnPress = (next: Decision) => (event: MouseEvent) =>
    decide(next, event.detail === 0);
  const refuseOnEnter = (event: KeyboardEvent) => {
    if (!sendsMessage(event)) return;
    event.preventDefault();
    if (written !== undefined) decide("refused", true);
  };
  const outcome =
    decided === undefined
      ? undefined
      : {
          allowed: text.allowed,
          always: text.alwaysAllowed,
          refused: text.refused,
        }[decided];
  return (
    <section
      aria-labelledby={requestId}
      {...rest}
      className={classes("ui-approval ui-lined", className)}
      data-decision={decided}
    >
      <p id={requestId} className="ui-approval__request">
        {request}
      </p>
      {facts.length > 0 && <DescriptionList items={facts} />}
      {children}
      {(said !== undefined || (first === undefined && !hideReply)) && (
        <div
          className="ui-approval__words"
          data-shown={waits || said !== undefined || undefined}
        >
          <div className="ui-approval__room">
            <ContentTransition value={said !== undefined}>
              {said === undefined ? (
                <Textarea
                  aria-label={text.instead}
                  placeholder={text.hint}
                  enterKeyHint="send"
                  minRows={1}
                  maxRows={5}
                  value={draft}
                  onValueChange={setDraft}
                  onKeyDown={refuseOnEnter}
                />
              ) : (
                <p className="ui-approval__said ui-typed">{said}</p>
              )}
            </ContentTransition>
          </div>
        </div>
      )}
      <div className="ui-approval__foot">
        {first === undefined && (
          <div
            ref={row}
            className="ui-approval__buttons"
            data-stacked={isStacked || undefined}
            inert={!waits}
            data-shown={waits || undefined}
          >
            <Button tone="quiet" onClick={decideOnPress("refused")}>
              {text.refuse}
            </Button>
            {allowAlways && (
              <Button tone="quiet" onClick={decideOnPress("always")}>
                {text.always}
              </Button>
            )}
            <Button tone="primary" onClick={decideOnPress("allowed")}>
              {text.allow}
            </Button>
          </div>
        )}
        {decided !== undefined && (
          <p
            ref={result}
            tabIndex={-1}
            className="ui-approval__result"
            data-keyed={keyed || undefined}
          >
            {decided === "refused" ? (
              <Icon icon={Ban} className="ui-line-sign" />
            ) : (
              <DrawnCheck
                size={16}
                className={classes(
                  "ui-line-sign",
                  first !== undefined && "ui-approval__still",
                )}
              />
            )}
            <InlineMeta items={[outcome, ...decidedBy]} />
          </p>
        )}
      </div>
      {region}
    </section>
  );
}
