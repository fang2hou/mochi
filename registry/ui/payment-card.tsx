"use client";

import { type ReactNode, useEffect, useState } from "react";
import { CardFace, type CardFaceProps, type CardLook } from "./card-face";
import { classes } from "./part";
import {
  networkOf,
  networkRules,
  type PaymentNetwork,
  ruleOf,
} from "./payment-number";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import "./payment-card.css";

export type { PaymentNetwork } from "./payment-number";

export type PaymentCardPart = "number" | "name" | "expiry" | "code";

// The artwork of the networks, which each of them gives to the shops that take its cards. Without it the card says the
// name in its own letters.
export type NetworkMarks = Readonly<Partial<Record<PaymentNetwork, ReactNode>>>;

export interface PaymentCardProps
  extends Omit<CardFaceProps, "back" | "turned" | "children">, CardLook {
  // As far as it is known. A `•` stands for a digit nobody is shown.
  readonly number?: string;
  // The last four digits of a saved card, in place of `number`.
  readonly last4?: string;
  readonly name?: string;
  // Month and year as four digits.
  readonly expiry?: string;
  // Only how many digits it has is shown.
  readonly code?: string;
  // Without it the network is read from the number.
  readonly network?: PaymentNetwork;
  readonly marks?: NetworkMarks;
  // Where the form is being filled in. The card turns over for a code on its back.
  readonly focus?: PaymentCardPart;
  readonly expired?: boolean;
  readonly expiryLabel?: string;
  readonly codeLabel?: string;
  readonly cardLabel?: string;
  readonly expiredLabel?: string;
}

const hidden = "•";
const shortNumber = 16;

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
  fr: { card: "Carte", expiry: "Expire", code: "Code", expired: "Expirée" },
  en: { card: "Card", expiry: "Expires", code: "Code", expired: "Expired" },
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
          style={{ "--at": at, "--group": group } as React.CSSProperties}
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
  const usual = Math.min(shortNumber, ...rule.lengths);
  const shown =
    last4 === undefined ? typed : last4.padStart(usual, hidden).slice(-usual);
  const count = Math.max(usual, shown.length);
  const groups = groupsFor(count, rule.groups);
  const codeInFront = rule.codeLength === 4;
  const [named, setNamed] = useState(network);
  if (network !== undefined && network !== named) setNamed(network);
  const mark =
    named === undefined
      ? undefined
      : (marks?.[named] ?? (
          <span className="ui-payment-card__word">
            {named === "amex" ? "Amex" : networkRules[named].name}
          </span>
        ));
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
  } as const;
  const style = color === undefined ? {} : { color };

  if (size === "mini")
    return (
      <CardFace {...shared} {...style}>
        {marks?.[named ?? "visa"] !== undefined && named !== undefined ? (
          <span className="ui-payment-card__mark">{marks[named]}</span>
        ) : (
          <Chip />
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
      <span
        className="ui-payment-card__mark"
        data-known={network === undefined ? undefined : ""}
      >
        <span key={named}>{mark}</span>
      </span>
      {codeInFront && codeDigits}
      <span
        className="ui-payment-card__number"
        style={{ "--count": count } as React.CSSProperties}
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
