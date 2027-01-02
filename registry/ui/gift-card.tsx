"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import type { CSSProperties, ReactNode } from "react";
import { CardFace } from "./card-face";
import { CountedAmount } from "./counted-amount";
import { Icon } from "./icon";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { GiftCardIcon } from "./payment-icons";
import { pressClass } from "./press";
import { RadioGroup } from "./radio-group";
import { SmallMochi } from "./small-mochi";
import { TillCard, type TillCardProps } from "./till-card";
import { useUiLocale, useUiText } from "./ui-text";
import "./gift-card.css";

const giftTexts = {
  ja: {
    name: "ギフトカード",
    balance: "残高",
    amount: "金額",
    of: "もとの金額 {amount}",
    from: "{name}より",
    look: "デザイン",
    plain: "無地",
    mochi: "もち",
    ribbon: "リボン",
    dots: "ドット",
  },
  zh: {
    name: "礼品卡",
    balance: "余额",
    amount: "面额",
    of: "原金额 {amount}",
    from: "来自{name}",
    look: "卡面",
    plain: "纯色",
    mochi: "Mochi",
    ribbon: "丝带",
    dots: "波点",
  },
  "zh-Hant": {
    name: "禮物卡",
    balance: "餘額",
    amount: "面額",
    of: "原始金額 {amount}",
    from: "來自{name}",
    look: "款式",
    plain: "素面",
    mochi: "麻糬",
    ribbon: "緞帶",
    dots: "圓點",
  },
  ko: {
    name: "기프트카드",
    balance: "잔액",
    amount: "금액",
    of: "총 {amount}",
    from: "{name} 보냄",
    look: "디자인",
    plain: "기본",
    mochi: "모찌",
    ribbon: "리본",
    dots: "도트",
  },
  fr: {
    name: "Carte cadeau",
    balance: "Solde",
    amount: "Montant",
    of: "sur {amount}",
    from: "De {name}",
    look: "Motif",
    plain: "Uni",
    mochi: "Mochi",
    ribbon: "Ruban",
    dots: "Pois",
  },
  en: {
    name: "Gift card",
    balance: "Balance",
    amount: "Amount",
    of: "of {amount}",
    from: "From {name}",
    look: "Design",
    plain: "Plain",
    mochi: "Mochi",
    ribbon: "Ribbon",
    dots: "Dots",
  },
};

export type GiftCardLook = "plain" | "mochi" | "ribbon" | "dots";

const dots = [
  [66, 7, 2],
  [79, 15, 4],
  [93, 8, 2.6],
  [60, 25, 2.4],
  [88, 29, 3],
  [73, 34, 2],
  [97, 43, 4],
] as const;

function Drawing({ look }: { readonly look: GiftCardLook }) {
  if (look === "plain") return null;
  if (look === "mochi")
    return (
      <span className="ui-gift-card__drawing" data-look="mochi">
        <SmallMochi />
        <SmallMochi />
      </span>
    );
  return (
    <svg
      aria-hidden
      className="ui-gift-card__drawing"
      data-look={look}
      viewBox="0 0 100 63.1"
    >
      {look === "dots" ? (
        dots.map(([x, y, size]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={size} />
        ))
      ) : (
        <>
          <path d="M77 0h6v63.1h-6z" />
          <path d="M80 20c-4-9-15-12-17-6s8 9 17 6c9 3 19 0 17-6s-13-3-17 6Z" />
          <path d="M79 20c-2 6-6 10-11 12l5 1 1 5c4-4 6-10 6-18 0 8 2 14 6 18l1-5 5-1c-5-2-9-6-11-12Z" />
          <circle cx="80" cy="20" r="3" />
        </>
      )}
    </svg>
  );
}

export interface GiftCardProps extends Omit<TillCardProps, "children"> {
  /** The original starting value loaded onto the gift card. */
  readonly amount: number;
  /** The remaining balance out of `amount`. Defaults to the full `amount`. */
  readonly balance?: number;
  /** The ISO currency code, such as `JPY` or `EUR`. */
  readonly currency: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
  /** The decorative artwork on the card: `plain`, `mochi`, `ribbon`, or `dots`. */
  readonly look?: GiftCardLook;
  /** The issuer or store name displayed on the card. */
  readonly name?: string;
  /** The issuer's logo or mark. Defaults to a generic gift card icon. */
  readonly mark?: ReactNode;
  /** The sender's name. */
  readonly from?: string;
  /** A short personal message from the sender printed on the card. */
  readonly message?: string;
  /** Formatted expiration text showing how long the card is valid. */
  readonly until?: ReactNode;
  /** Overrides the default text for the remaining balance label. */
  readonly balanceLabel?: string;
  /** Overrides the default text for the original amount, using `{amount}` for the value. */
  readonly ofLabel?: string;
  /** Overrides the default text for the sender line, using `{name}` for the sender's name. */
  readonly fromLabel?: string;
}

// A gift that is paid with: from whom it is, what is left on it, and its code at the till.
export function GiftCard({
  amount,
  balance = amount,
  currency,
  locale: givenLocale,
  look = "plain",
  name,
  mark,
  from,
  message,
  until,
  balanceLabel,
  ofLabel,
  fromLabel,
  className,
  ...rest
}: GiftCardProps) {
  const locale = useUiLocale(givenLocale);
  const words = useUiText(
    giftTexts,
    { name, balance: balanceLabel, of: ofLabel, from: fromLabel },
    givenLocale,
  );
  const isUsed = balance < amount;
  // Both sums are written in one form.
  const isRound = Number.isInteger(balance) && Number.isInteger(amount);
  return (
    <TillCard {...rest} className={classes("ui-gift-card", className)}>
      <Drawing look={look} />
      <span className="ui-gift-card__head" data-head>
        <span className="ui-gift-card__mark">
          {mark ?? <Icon icon={GiftCardIcon} size={24} />}
        </span>
        <span className="ui-gift-card__name">{words.name}</span>
      </span>
      {(message !== undefined || from !== undefined) && (
        <span className="ui-gift-card__letter">
          {message !== undefined && (
            <span className="ui-gift-card__message">{message}</span>
          )}
          {from !== undefined && (
            <span className="ui-gift-card__from">
              {words.from.replace("{name}", from)}
            </span>
          )}
        </span>
      )}
      <span className="ui-gift-card__foot">
        <span className="ui-gift-card__label">
          {isUsed ? words.balance : words.amount}
          {isUsed && (
            <span className="ui-tabular">
              {words.of.replace(
                "{amount}",
                formatMoney(amount, { currency, locale, short: isRound }),
              )}
            </span>
          )}
        </span>
        <span className="ui-gift-card__sum">
          <CountedAmount
            className="ui-gift-card__figure"
            value={balance}
            short={isRound}
            currency={currency}
            locale={locale}
          />
          {until !== undefined && (
            <span className="ui-gift-card__until ui-tabular">{until}</span>
          )}
        </span>
      </span>
      <span
        className="ui-gift-card__left"
        data-used={isUsed || undefined}
        style={{ "--left": amount > 0 ? balance / amount : 0 } as CSSProperties}
      />
    </TillCard>
  );
}

export interface GiftCardDesignPickerProps {
  /** The selected card artwork style. */
  readonly value: GiftCardLook;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange: (value: GiftCardLook) => void;
  /** The available card artwork styles, displayed in the given order. */
  readonly looks?: readonly GiftCardLook[];
  /** The accent color applied to the preview thumbnails. */
  readonly color?: string;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Custom display names for the artwork styles, keyed by style name. */
  readonly names?: Readonly<Partial<Record<GiftCardLook, string>>>;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

// The looks as small cards, to choose one for a gift.
export function GiftCardDesignPicker({
  value,
  onValueChange,
  looks = ["plain", "mochi", "ribbon", "dots"],
  color,
  label,
  names,
  className,
  style,
}: GiftCardDesignPickerProps) {
  const words = useUiText(giftTexts, { look: label, ...names });
  return (
    <RadioGroup<GiftCardLook>
      aria-label={words.look}
      className={classes("ui-gift-looks", className)}
      style={style}
      value={value}
      onValueChange={(next) => onValueChange(next)}
    >
      {looks.map((look) => (
        <BaseRadio.Root
          key={look}
          value={look}
          aria-label={words[look]}
          className={`ui-gift-looks__look ${pressClass}`}
        >
          <CardFace
            size="mini"
            selected={look === value}
            {...(color !== undefined && { color })}
          >
            <Drawing look={look} />
          </CardFace>
        </BaseRadio.Root>
      ))}
    </RadioGroup>
  );
}
