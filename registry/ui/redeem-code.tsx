"use client";

import { X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { ContentTransition } from "./content-transition";
import { FeedbackButton } from "./feedback";
import { Field, FieldLabel, FieldMessage } from "./field";
import { Icon } from "./icon";
import { Input } from "./input";
import { noLogin } from "./no-login";
import { classes } from "./part";
import { RedeemCodeIcon } from "./payment-icons";
import {
  readRedeemCode,
  type RedeemCodeRule,
  tidyRedeemCode,
} from "./redeem-text";
import { formatElapsed } from "./time-format";
import { useNow } from "./use-now";
import { useUiLocale, useUiText } from "./ui-text";
import "./redeem-code.css";

export type { RedeemCodeRule } from "./redeem-text";

const redeemTexts = {
  ja: {
    label: "クーポン・ギフトカード番号",
    apply: "使う",
    remove: "取り消す",
    used: "このコードはすでに使用されています。",
    expired: "このコードは有効期限が切れています。",
    unfit: "この注文では使えません。",
    missing: "コードが見つかりません。入力を確認してください。",
    blocked:
      "入力回数が上限に達しました。{time}待ってからもう一度お試しください。",
  },
  zh: {
    label: "优惠码或礼品卡码",
    apply: "使用",
    remove: "移除",
    used: "这个码已经用过了。",
    expired: "这个码已过期。",
    unfit: "这笔订单不能使用此码。",
    missing: "找不到这个码，请检查输入是否正确。",
    blocked: "尝试次数过多，请在 {time} 后重试。",
  },
  "zh-Hant": {
    label: "優惠碼或禮物卡代碼",
    apply: "套用",
    remove: "移除",
    used: "這組代碼已使用過。",
    expired: "這組代碼已過期。",
    unfit: "這筆訂單不能使用這組代碼。",
    missing: "找不到這組代碼，請確認是否輸入正確。",
    blocked: "嘗試次數過多，請於 {time} 後再試。",
  },
  ko: {
    label: "할인 코드 또는 기프트카드 코드",
    apply: "적용",
    remove: "적용 취소",
    used: "이미 사용한 코드입니다.",
    expired: "유효기간이 지난 코드입니다.",
    unfit: "이 주문에는 사용할 수 없는 코드입니다.",
    missing: "코드를 찾을 수 없습니다. 입력한 내용을 확인해 주세요.",
    blocked: "입력 횟수를 초과했습니다. {time} 뒤에 다시 시도해 주세요.",
  },
  fr: {
    label: "Code promo ou de carte cadeau",
    apply: "Appliquer",
    remove: "Retirer",
    used: "Ce code a déjà été utilisé.",
    expired: "Ce code a expiré.",
    unfit: "Ce code ne s’applique pas à cette commande.",
    missing: "Code introuvable. Vérifiez le code saisi.",
    blocked: "Trop de tentatives. Réessayez dans {time}.",
  },
  en: {
    label: "Promo or gift code",
    apply: "Apply",
    remove: "Remove",
    used: "This code has already been used.",
    expired: "This code has expired.",
    unfit: "This code doesn’t apply to this order.",
    missing: "We couldn’t find that code. Check what you entered.",
    blocked: "Too many attempts. Try again in {time}.",
  },
};

type RedeemText = keyof (typeof redeemTexts)["en"];

export type RedeemState =
  | "idle"
  | "checking"
  | "done"
  | "used"
  | "expired"
  | "unfit"
  | "missing"
  | "blocked";

export interface RedeemCodeProps extends Omit<
  ComponentProps<"div">,
  "onChange" | "children"
> {
  /** The controlled code string in the input, kept visible regardless of validation outcome. */
  readonly value: string;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange: (value: string) => void;
  /**
   * Redemption status: `idle`, `checking`, `done`, or a rejection reason (`used`, `expired`, `unfit`, `missing`,
   * `blocked`).
   */
  readonly state: RedeemState;
  /** Called with the normalized code (trimmed of spaces and uppercased) when submitted. */
  readonly onRedeem: (code: string) => void;
  /** Called when an applied code is removed. Omit it to hide the button. */
  readonly onRemove?: () => void;
  /** Allowed character set and grouping pattern used to auto-correct minor typing slips. */
  readonly rule?: RedeemCodeRule;
  /** The benefit unlocked by the code once its state is `done`. */
  readonly gain?: ReactNode;
  /** Supplemental detail added to the status message, such as a minimum order amount. */
  readonly message?: string;
  /** Timestamp until retries are unlocked in the `blocked` state, in milliseconds since the Unix epoch. */
  readonly blockedUntil?: number;
  /** Example code shown as placeholder text when the field is empty. */
  readonly placeholder?: string;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /**
   * Shows the visible label. Set it to `false` when an adjacent heading already names it; screen readers still announce
   * it.
   */
  readonly showLabel?: boolean;
  /** Overrides the default text for any built-in strings, keyed by name. */
  readonly texts?: Readonly<Partial<Record<RedeemText, string>>>;
}

function Wait({
  until,
  sentence,
}: {
  readonly until: number;
  readonly sentence: string;
}) {
  const left = Math.max(0, until - useNow(1000));
  const [before = "", after = ""] = sentence.split("{time}");
  const time = formatElapsed(left, useUiLocale());
  return (
    <p className="ui-redeem-code__wait">
      {before}
      <span className="ui-redeem-code__time ui-tabular">{time}</span>
      {after}
    </p>
  );
}

// Takes a code back that is in use.
export function RemoveCode({
  label,
  className,
  ...rest
}: Omit<ComponentProps<typeof IconButton>, "label" | "children"> & {
  /** Overrides the default label of the remove-code button. */
  readonly label?: string | undefined;
}) {
  const words = useUiText(redeemTexts, { remove: label });
  return (
    <IconButton
      size="compact"
      tone="plain"
      tooltipAlign="end"
      {...rest}
      label={words.remove}
      className={classes("ui-redeem-code__remove", className)}
    >
      <Icon icon={X} size={16} />
    </IconButton>
  );
}

// One field for a code of any kind, and what came of it in the same place.
export function RedeemCode({
  value,
  onValueChange,
  state,
  onRedeem,
  onRemove,
  rule = {},
  gain,
  message,
  blockedUntil,
  placeholder,
  disabled = false,
  showLabel = true,
  texts,
  className,
  ...rest
}: RedeemCodeProps) {
  const words = useUiText(redeemTexts, texts);
  const field = useRef<HTMLInputElement>(null);
  const [wasRemoved, setWasRemoved] = useState(false);
  const isDone = state === "done";
  const isBlocked = state === "blocked";
  const code = readRedeemCode(value, rule);
  const error =
    message ??
    (state === "used" ||
    state === "expired" ||
    state === "unfit" ||
    state === "missing"
      ? words[state]
      : undefined);
  const hasError = !isDone && state !== "idle" && error !== undefined;
  const tidy = (text: string) => tidyRedeemCode(text, rule);
  const redeem = () => {
    if (code === "" || state === "checking" || isBlocked) return;
    if (tidy(value) !== value) onValueChange(tidy(value));
    onRedeem(code);
  };
  useEffect(() => {
    if (!wasRemoved || isDone) return;
    setWasRemoved(false);
    field.current?.focus();
  }, [wasRemoved, isDone]);
  return (
    <div
      {...rest}
      className={classes("ui-redeem-code", className)}
      data-state={state}
    >
      <Field invalid={hasError} disabled={disabled || isBlocked}>
        <FieldLabel {...(!showLabel && { className: "ui-spoken" })}>
          {words.label}
        </FieldLabel>
        <ContentTransition value={isDone} animateHeight={false}>
          {isDone ? (
            <div className="ui-redeem-code__done ui-lined ui-holder">
              <Icon icon={RedeemCodeIcon} size={20} />
              <span className="ui-redeem-code__words">
                <span className="ui-redeem-code__code">{tidy(value)}</span>
                {gain !== undefined && (
                  <strong className="ui-redeem-code__gain">{gain}</strong>
                )}
              </span>
              {onRemove !== undefined && (
                <RemoveCode
                  label={texts?.remove}
                  onClick={() => {
                    setWasRemoved(true);
                    onRemove();
                  }}
                />
              )}
            </div>
          ) : (
            <div className="ui-redeem-code__row">
              <Input
                ref={field}
                size="large"
                inputClassName="ui-redeem-code__field"
                {...noLogin}
                autoComplete="off"
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="done"
                placeholder={placeholder}
                value={value}
                readOnly={state === "checking"}
                onChange={(event) => onValueChange(event.currentTarget.value)}
                onPaste={(event) => {
                  const {
                    value: before,
                    selectionStart,
                    selectionEnd,
                  } = event.currentTarget;
                  const isWhole =
                    (selectionEnd ?? 0) - (selectionStart ?? 0) ===
                    before.length;
                  if (!isWhole) return;
                  event.preventDefault();
                  onValueChange(tidy(event.clipboardData.getData("text")));
                }}
                onBlur={() => {
                  if (tidy(value) !== value) onValueChange(tidy(value));
                }}
                onEnter={redeem}
              />
              <FeedbackButton
                tone="ghost"
                className="ui-redeem-code__apply"
                feedback={state === "checking" ? "working" : "idle"}
                disabled={disabled || isBlocked || code === ""}
                onClick={redeem}
              >
                {words.apply}
              </FeedbackButton>
            </div>
          )}
        </ContentTransition>
        {isBlocked ? (
          <Wait until={blockedUntil ?? 0} sentence={words.blocked} />
        ) : (
          <FieldMessage {...(hasError && { error })} />
        )}
      </Field>
    </div>
  );
}
