"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { CardFace, type CardFaceProps, type CardLook } from "./card-face";
import { classes } from "./part";
import type { PaymentMarkTone } from "./payment-mark";
import { type NetworkMarks, networkMarks } from "./payment-marks";
import {
  networkOf,
  networkRules,
  type PaymentNetwork,
  ruleOf,
} from "./payment-number";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import "./payment-card.css";

export type { NetworkMarks } from "./payment-marks";
export type { PaymentNetwork } from "./payment-number";

export type PaymentCardPart = "number" | "name" | "expiry" | "code";

export interface PaymentCardProps
  extends Omit<CardFaceProps, "back" | "turned" | "children">, CardLook {
  /** Known card digits, using `•` to mask hidden digits. */
  readonly number?: string;
  /** Last four digits of a saved card, used instead of `number`. */
  readonly last4?: string;
  /** Cardholder name as printed on the card. */
  readonly name?: string;
  /** Four-digit expiration month and year, such as `0828`. */
  readonly expiry?: string;
  /** Security code, rendered as masked dots matching its length. */
  readonly code?: string;
  /** Card network such as `visa`. Defaults to detecting the network from `number`. */
  readonly network?: PaymentNetwork;
  /** Custom network logos overriding some or all built-in marks. */
  readonly marks?: NetworkMarks;
  /** `color` or `mono` network logos; `auto` keeps marks muted until the card number identifies one. */
  readonly markTone?: PaymentMarkTone;
  /** Accepted card networks shown in a row until a network is detected, or `[]` to show none. */
  readonly accepted?: readonly PaymentNetwork[];
  /**
   * Highlights the active field on the card. The card flips over when `code` is focused and the code is on its back.
   */
  readonly focus?: PaymentCardPart;
  /** Marks the card visually as expired. */
  readonly expired?: boolean;
  /** Overrides the default text for the expiration date caption. */
  readonly expiryLabel?: string;
  /** Overrides the default text for the security code caption. */
  readonly codeLabel?: string;
  /** Overrides the default text for the accessible description of the card. */
  readonly cardLabel?: string;
  /** Overrides the default text for the expired badge. */
  readonly expiredLabel?: string;
}

const hidden = "•";
const shortNumber = 16;
const usuallyAccepted: readonly PaymentNetwork[] = [
  "visa",
  "mastercard",
  "jcb",
  "amex",
  "unionpay",
];

const cardTexts = {
  ja: {
    card: "カード",
    expiry: "有効期限",
    code: "コード",
    expired: "期限切れ",
  },
  zh: { card: "银行卡", expiry: "有效期", code: "安全码", expired: "已过期" },
  "zh-Hant": {
    card: "卡片",
    expiry: "有效期限",
    code: "安全碼",
    expired: "已過期",
  },
  ko: {
    card: "카드",
    expiry: "유효기간",
    code: "보안 코드",
    expired: "만료됨",
  },
  fr: {
    card: "Carte",
    expiry: "Expiration",
    code: "Code de sécurité",
    expired: "Expirée",
  },
  en: {
    card: "Card",
    expiry: "Expires",
    code: "Security code",
    expired: "Expired",
  },
};

interface DigitProps {
  readonly digit: string | undefined;
  // How many come before it at the same moment.
  readonly wait?: number;
}

// A dent in the dough that a digit rises from.
function Digit({ digit, wait = 0 }: DigitProps) {
  const [last, setLast] = useState(digit);
  if (digit !== undefined && digit !== last) setLast(digit);
  return (
    <span
      className="ui-payment-card__digit"
      data-filled={digit === undefined ? undefined : ""}
      data-hidden={last === hidden || undefined}
      style={wait === 0 ? undefined : { transitionDelay: `${wait * 24}ms` }}
    >
      <span>{last === hidden ? "" : last}</span>
    </span>
  );
}

function useLength(length: number): number {
  const [before, setBefore] = useState(length);
  useEffect(() => setBefore(length), [length]);
  return before;
}

function Digits({
  text,
  groups,
  className,
}: {
  readonly text: string;
  readonly groups: readonly number[];
  readonly className: string;
}) {
  const before = useLength(text.length);
  const places = groups.flatMap((size, group) =>
    Array.from({ length: size }, () => group),
  );
  return (
    <span className={className}>
      {places.map((group, at) => (
        <span
          key={at}
          className="ui-payment-card__place"
          style={{ "--at": at, "--group": group } as CSSProperties}
        >
          <Digit digit={text[at]} wait={Math.max(0, at - before)} />
        </span>
      ))}
    </span>
  );
}

// The groups cut to so many digits.
function groupsFor(count: number, groups: readonly number[]) {
  let left = count;
  return groups
    .map((size) => {
      const own = Math.min(size, left);
      left -= own;
      return own;
    })
    .filter((size) => size > 0);
}

function Chip() {
  return (
    <svg
      aria-hidden
      className="ui-payment-card__chip"
      viewBox="0 0 38 28"
      fill="none"
    >
      <rect x="0.75" y="0.75" width="36.5" height="26.5" rx="8" />
      <path d="M1 10h9.5a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H1M37 10h-9.5a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3H37M19 1v7M19 20v7" />
    </svg>
  );
}

interface MarksProps {
  readonly known: PaymentNetwork | undefined;
  readonly accepted: readonly PaymentNetwork[];
  readonly marks: NetworkMarks | undefined;
}

// The one the number belongs to goes from its place in the row to the end of it, grows and gets its lettering there.
function Marks({ known, accepted, marks }: MarksProps) {
  const [change, setChange] = useState<{
    readonly to: PaymentNetwork | undefined;
    // It is still seen while it goes.
    readonly from?: PaymentNetwork | undefined;
    readonly way?: "travel" | "swap";
  }>({ to: known });
  if (known !== change.to)
    setChange({
      to: known,
      from: change.to,
      way: change.to === undefined ? "travel" : "swap",
    });
  const [hasRow, setHasRow] = useState(false);
  if (!hasRow && known === undefined && accepted.length > 0) setHasRow(true);
  const row = hasRow ? accepted : [];
  const named = [known, change.from].filter((network) => network !== undefined);
  const all = [...new Set([...row, ...named])];
  return (
    <span
      className="ui-payment-card__marks"
      data-way={change.way}
      data-known={known === undefined ? undefined : ""}
    >
      {all.map((network) => {
        const { Mark, of } = networkMarks[network];
        const { width, sign } = of.full;
        const own = marks?.[network];
        const at = row.indexOf(network);
        const place = {
          "--at": at < 0 ? 0 : row.length - 1 - at,
          ...(own === undefined &&
            sign !== undefined && {
              "--width": width / 48,
              "--grow": sign.scale,
              "--x": sign.x / 48,
              "--y": sign.y / 48,
            }),
        } as CSSProperties;
        return (
          <span
            key={network}
            className="ui-payment-card__network"
            data-known={network === known ? "" : undefined}
            data-extra={at < 0 || undefined}
            style={place}
          >
            {hasRow && (
              <span className="ui-payment-card__sign">{own ?? <Mark />}</span>
            )}
            {named.includes(network) && (
              <span className="ui-payment-card__full">
                {own ?? <Mark form="full" />}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}

// A payment card of our own drawing. It shows what a form beside it is told, or a card that is saved. It keeps nothing
// and sends nothing: card data belongs into the fields of the payment provider, which tell their network and focus.
export function PaymentCard({
  number,
  last4,
  name,
  expiry = "",
  code = "",
  network: given,
  marks,
  markTone = "auto",
  accepted = usuallyAccepted,
  focus,
  expired = false,
  color,
  size = "regular",
  className,
  expiryLabel,
  codeLabel,
  cardLabel,
  expiredLabel,
  ...rest
}: PaymentCardProps) {
  const words = useUiText(cardTexts, {
    card: cardLabel,
    expiry: expiryLabel,
    code: codeLabel,
    expired: expiredLabel,
  });
  const typed = (number ?? "").normalize("NFKC").replace(/[^\d•]/g, "");
  const network = given ?? networkOf(typed);
  const rule = ruleOf(network);
  const usual = rule.lengths[0] ?? shortNumber;
  const shown =
    last4 === undefined ? typed : last4.padStart(usual, hidden).slice(-usual);
  const count = Math.max(usual, shown.length);
  const groups = groupsFor(count, rule.groups);
  const codeInFront = rule.codeLength === 4;
  const [named, setNamed] = useState(network);
  if (network !== undefined && network !== named) setNamed(network);
  const ending = shown.length >= usual ? shown.slice(-4) : "";
  const shared = {
    ...rest,
    size,
    role: "img",
    "aria-label": [
      network === undefined ? words.card : networkRules[network].name,
      /^\d{4}$/.test(ending) ? `•••• ${ending}` : undefined,
      expired ? words.expired : undefined,
    ]
      .filter(Boolean)
      .join(" "),
    className: classes("ui-payment-card", className),
    "data-network": network,
    "data-expired": expired || undefined,
    "data-mark-tone": markTone,
  } as const;
  const style = color === undefined ? {} : { color };

  const MiniMark = networkMarks[named ?? "visa"].Mark;
  if (size === "mini")
    return (
      <CardFace {...shared} {...style}>
        {named === undefined ? (
          <Chip />
        ) : (
          <span className="ui-payment-card__mark">
            {marks?.[named] ?? <MiniMark />}
          </span>
        )}
        <span className="ui-payment-card__ending">{ending}</span>
      </CardFace>
    );

  const codeDigits = (
    <Digits
      className="ui-payment-card__code"
      text={hidden.repeat(code.length)}
      groups={[rule.codeLength]}
    />
  );
  return (
    <CardFace
      {...shared}
      {...style}
      data-focus={focus}
      data-code-in-front={codeInFront || undefined}
      turned={focus === "code" && !codeInFront}
      back={
        <>
          <span className="ui-payment-card__stripe" />
          <span className="ui-payment-card__signature">
            <span className="ui-payment-card__safe">
              {!codeInFront && codeDigits}
            </span>
          </span>
          <span className="ui-payment-card__code-label ui-chrome">
            {words.code}
          </span>
        </>
      }
    >
      <span className="ui-payment-card__frame" data-for="front" />
      <Chip />
      <Marks
        known={network}
        accepted={last4 === undefined ? accepted : []}
        marks={marks}
      />
      {codeInFront && codeDigits}
      <span
        className="ui-payment-card__number"
        style={{ "--count": count } as CSSProperties}
        data-long={count > shortNumber || undefined}
      >
        <Digits
          className="ui-payment-card__digits"
          text={shown}
          groups={groups}
        />
      </span>
      <span
        className="ui-payment-card__name"
        data-filled={name === undefined || name === "" ? undefined : ""}
      >
        <TextMorph text={name ?? ""} />
      </span>
      <span className="ui-payment-card__expiry">
        <span className="ui-payment-card__expiry-label ui-chrome">
          {expired ? words.expired : words.expiry}
        </span>
        <span className="ui-payment-card__date">
          <Digit digit={expiry[0]} />
          <Digit digit={expiry[1]} />
          <span className="ui-payment-card__slash" />
          <Digit digit={expiry[2]} />
          <Digit digit={expiry[3]} />
        </span>
      </span>
    </CardFace>
  );
}
