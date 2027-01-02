"use client";

import { RotateCw, ScanLine } from "lucide-react";
import { type ComponentProps, type ReactNode, useId } from "react";
import { Button, IconButton } from "./button";
import { Collapsible, CollapsiblePanel } from "./collapsible";
import { DigitsInput } from "./digits-input";
import { DrawnCheck } from "./feedback";
import { Field, FieldLabel, FieldMessage } from "./field";
import type { FieldSize } from "./field-box";
import { Icon } from "./icon";
import {
  groupMemberNumber,
  longestOf,
  type MemberNumberRule,
  memberNumberState,
} from "./member-number";
import { noLogin } from "./no-login";
import { classes } from "./part";
import { MemberCardIcon } from "./payment-icons";
import { digitsOf } from "./payment-number";
import { Spinner } from "./spinner";
import { useUiText } from "./ui-text";
import "./member-link.css";

export type { MemberNumberRule } from "./member-number";

const linkTexts = {
  ja: {
    number: "会員番号",
    scan: "カードを読み取る",
    hint: "カードにある{digits}桁の番号",
    checking: "確認中",
    found: "会員証が見つかりました",
    wrong: "番号が合いません。カードの番号を確認してください。",
    taken: "この番号は別のアカウントに連携されています。",
    missing: "その会員番号は見つかりませんでした。",
    down: "現在、番号を確認できません。",
    retry: "もう一度試す",
  },
  zh: {
    number: "会员卡号",
    scan: "扫描会员卡",
    hint: "卡面上的 {digits} 位卡号",
    checking: "正在查询",
    found: "已找到会员卡",
    wrong: "卡号有误，请核对数字。",
    taken: "该卡号已绑定其他账号。",
    missing: "找不到这个卡号。",
    down: "暂时无法查询卡号。",
    retry: "重试",
  },
  "zh-Hant": {
    number: "會員卡號",
    scan: "掃描會員卡",
    hint: "會員卡上的 {digits} 碼卡號",
    checking: "查詢中",
    found: "已找到會員卡",
    wrong: "卡號有誤，請檢查輸入的數字。",
    taken: "此卡號已綁定其他帳號。",
    missing: "找不到這個卡號。",
    down: "目前無法查詢卡號，請稍後再試。",
    retry: "再試一次",
  },
  ko: {
    number: "멤버십 번호",
    scan: "카드 스캔",
    hint: "카드에 적힌 {digits}자리 번호",
    checking: "확인 중",
    found: "멤버십 확인됨",
    wrong: "번호가 맞지 않습니다. 숫자를 다시 확인해 주세요.",
    taken: "이미 다른 계정에 연동된 번호입니다.",
    missing: "등록된 번호를 찾을 수 없습니다.",
    down: "지금은 번호를 확인할 수 없습니다.",
    retry: "다시 시도",
  },
  fr: {
    number: "Numéro de carte",
    scan: "Scanner la carte",
    hint: "Les {digits} chiffres inscrits sur la carte",
    checking: "Vérification",
    found: "Carte trouvée",
    wrong: "Ce numéro est incorrect. Vérifiez les chiffres saisis.",
    taken: "Ce numéro est déjà associé à un autre compte.",
    missing: "Ce numéro est introuvable.",
    down: "Impossible de vérifier le numéro pour le moment.",
    retry: "Réessayer",
  },
  en: {
    number: "Member number",
    scan: "Scan card",
    hint: "The {digits}-digit number on your card",
    checking: "Checking",
    found: "Member card found",
    wrong: "That number doesn’t look right. Check the digits.",
    taken: "This number is already linked to another account.",
    missing: "We couldn’t find this number.",
    down: "We can’t verify numbers right now.",
    retry: "Try again",
  },
};

type LinkText = keyof (typeof linkTexts)["en"];

// What came of the number: `taken` by another account, `missing` in the programme, or its service is `down`.
export type MemberLinkState =
  "idle" | "checking" | "found" | "taken" | "missing" | "down";

export interface MemberLinkProps extends Omit<
  ComponentProps<"div">,
  "onChange" | "children"
> {
  /** The loyalty program name. */
  readonly name: string;
  /** The program logo or mark. Defaults to a generic member card icon. */
  readonly mark?: ReactNode;
  /** The controlled raw digits of the entered member number. */
  readonly value: string;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange: (value: string) => void;
  /** Validation and formatting rule specifying digit length, grouping, and check-digit calculation. */
  readonly rule: MemberNumberRule;
  /**
   * Lookup status: `idle`, `checking`, `found`, already `taken`, `missing`, or `down` if the service is unreachable.
   */
  readonly state: MemberLinkState;
  /** Called with the complete member number automatically and on manual retry. */
  readonly onCheck: (number: string) => void;
  /** Called to open the app's camera scanner. Omit it to hide the button. */
  readonly onScan?: () => void;
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Matched account preview revealed below the input, such as a `MemberCard` and link button. */
  readonly children?: ReactNode;
  /** Overrides the default text for any built-in strings, keyed by name. */
  readonly texts?: Readonly<Partial<Record<LinkText, string>>>;
}

// The number of a member card, checked while it is typed.
export function MemberLink({
  name,
  mark,
  value,
  onValueChange,
  rule,
  state,
  onCheck,
  onScan,
  size = "large",
  disabled = false,
  texts,
  className,
  children,
  ...rest
}: MemberLinkProps) {
  const words = useUiText(linkTexts, texts);
  const heading = useId();
  const longest = longestOf(rule);
  const written = memberNumberState(value, rule);
  const error =
    written === "wrong"
      ? words.wrong
      : state === "taken" || state === "missing" || state === "down"
        ? words[state]
        : undefined;
  const digits =
    typeof rule.digits === "number" ? [rule.digits] : [...rule.digits];
  const enter = (number: string) => {
    if (number === value) return;
    onValueChange(number);
    if (memberNumberState(number, rule) === "right") onCheck(number);
  };
  return (
    <div
      role="group"
      aria-labelledby={heading}
      {...rest}
      className={classes("ui-member-link", className)}
    >
      <div className="ui-member-link__head">
        <span className="ui-member-link__mark">
          {mark ?? <Icon icon={MemberCardIcon} size={24} />}
        </span>
        <span className="ui-member-link__name" id={heading}>
          {name}
        </span>
      </div>
      <Field invalid={error !== undefined} disabled={disabled}>
        <FieldLabel>{words.number}</FieldLabel>
        <DigitsInput
          {...noLogin}
          size={size}
          value={value}
          format={(number) => groupMemberNumber(number, rule.groups)}
          read={(text) => digitsOf(text).slice(0, longest)}
          onDigits={enter}
          onEnter={() => {
            if (written === "right") onCheck(value);
          }}
          trailing={
            <>
              <span className="ui-member-link__sign" data-state={state}>
                {state === "checking" ? (
                  <Spinner size={16} label={words.checking} />
                ) : state === "found" ? (
                  <DrawnCheck size={20} />
                ) : value.length === longest ? null : (
                  <span
                    className="ui-member-link__count ui-tabular"
                    aria-hidden
                  >
                    {value.length}/{longest}
                  </span>
                )}
              </span>
              {onScan !== undefined && (
                <IconButton
                  label={words.scan}
                  disabled={disabled}
                  onClick={onScan}
                >
                  <Icon icon={ScanLine} size={16} />
                </IconButton>
              )}
            </>
          }
        />
        <div className="ui-member-link__answer">
          <FieldMessage {...(error !== undefined && { error })}>
            {state === "found"
              ? words.found
              : words.hint.replace("{digits}", digits.join("–"))}
          </FieldMessage>
          {state === "down" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => onCheck(value)}
            >
              {words.retry}
            </Button>
          )}
        </div>
      </Field>
      <Collapsible open={state === "found" && children !== undefined}>
        <CollapsiblePanel className="ui-member-link__found">
          {children}
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
