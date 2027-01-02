"use client";

import { Copy } from "lucide-react";
import {
  Children,
  type ComponentProps,
  createContext,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  use,
  useId,
  useMemo,
  useState,
} from "react";
import { CardFace, type CardFaceProps, type CardLook } from "./card-face";
import { FeedbackButton, useFeedback } from "./feedback";
import { Icon } from "./icon";
import { groupMemberNumber } from "./member-number";
import { classes } from "./part";
import { pressApartClass, pressClass } from "./press";
import { ScanCode, type ScanCodeFormat } from "./scan-code";
import { useUiText } from "./ui-text";
import { useWakeLock } from "./use-wake-lock";
import "./till-card.css";

const tillTexts = {
  ja: {
    copy: "カード番号をコピー",
    copied: "コピーしました",
    failed: "コピーできませんでした",
    wallet: "カード一覧",
  },
  zh: {
    copy: "复制卡号",
    copied: "已复制",
    failed: "复制失败",
    wallet: "卡包",
  },
  "zh-Hant": {
    copy: "複製卡號",
    copied: "已複製",
    failed: "無法複製",
    wallet: "卡夾",
  },
  ko: {
    copy: "카드 번호 복사",
    copied: "복사됨",
    failed: "복사 실패",
    wallet: "카드 지갑",
  },
  fr: {
    copy: "Copier le numéro de carte",
    copied: "Copié",
    failed: "Impossible de copier",
    wallet: "Portefeuille de cartes",
  },
  en: {
    copy: "Copy card number",
    copied: "Copied",
    failed: "Couldn’t copy",
    wallet: "Cards",
  },
};

interface Wallet {
  readonly value: string | undefined;
  readonly onValueChange: (value: string | undefined) => void;
}

const Wallet = createContext<Wallet | undefined>(undefined);

interface Place {
  // How many of the cards in the stack stand behind this one.
  readonly behind: number;
  // The last one where there is no pocket: nothing covers it.
  readonly isWhole: boolean;
}

const Place = createContext<Place | undefined>(undefined);

export interface TillCode {
  /** The card number shown below the barcode or QR code, paired with a copy button. */
  readonly number: string;
  /** The raw payload encoded in the barcode or QR code when different from the visible card number. */
  readonly code?: string;
  /** `bar` renders retail-compatible Code 128 for ASCII letters and digits; `qr` encodes arbitrary text. */
  readonly format?: ScanCodeFormat;
  /** Digit grouping lengths for formatting the card number, such as `[4, 4, 4]`. */
  readonly groups?: readonly number[];
}

export interface TillCardProps
  extends
    Omit<CardFaceProps, "back" | "turned" | "size" | "tilt">,
    Omit<CardLook, "tilt">,
    TillCode {
  /** Unique identifier for this card inside a `CardWallet`. */
  readonly value?: string;
  /** The controlled open state of the code slip sliding out from beneath the card. */
  readonly open?: boolean;
  /** Shows the code slip initially, when uncontrolled. */
  readonly defaultOpen?: boolean;
  /** Called with the new open state when the code slip slides out or retracts. */
  readonly onOpenChange?: (open: boolean) => void;
  /** Helper text below the card number, such as a PIN or code refresh notice. */
  readonly codeNote?: ReactNode;
  /** Overrides the default label of the copy number button. */
  readonly copyLabel?: string;
  /** Overrides the default text for the copied confirmation state. */
  readonly copiedLabel?: string;
}

function CodeNumber({
  number,
  groups,
  copyLabel,
  copiedLabel,
}: Pick<TillCardProps, "number" | "groups" | "copyLabel" | "copiedLabel">) {
  const words = useUiText(tillTexts, { copy: copyLabel, copied: copiedLabel });
  const { state, run } = useFeedback();
  const written = /^\d+$/.test(number)
    ? groupMemberNumber(number, groups)
    : number;
  return (
    <FeedbackButton
      tone="ghost"
      size="small"
      className="ui-till-card__number ui-tabular"
      aria-label={`${written} ${words.copy}`}
      feedback={state}
      doneLabel={words.copied}
      failedLabel={words.failed}
      trailing={<Icon icon={Copy} size={14} />}
      onClick={() =>
        void run(async () => navigator.clipboard.writeText(number))
      }
    >
      {written}
    </FeedbackButton>
  );
}

// A card at the till. A press draws a slip with its code out from under it, so the name and what is on the card stay in
// view beside the code. In a `CardWallet` it rises out of the pocket first.
export function TillCard({
  value,
  open: givenOpen,
  defaultOpen = false,
  onOpenChange,
  number,
  code = number,
  format = "bar",
  groups,
  codeNote,
  copyLabel,
  copiedLabel,
  className,
  style,
  children,
  ...rest
}: TillCardProps) {
  const wallet = use(Wallet);
  const place = use(Place);
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const slip = useId();
  const isOpen =
    wallet === undefined
      ? (givenOpen ?? ownOpen)
      : value !== undefined && wallet.value === value;
  const change = (next: boolean) => {
    setOwnOpen(next);
    onOpenChange?.(next);
    wallet?.onValueChange(next ? value : undefined);
  };
  useWakeLock(isOpen);
  return (
    <div
      className={classes("ui-till-card", className)}
      style={{
        ...style,
        ...(place !== undefined && { "--card-behind": place.behind }),
      }}
      data-open={isOpen || undefined}
      data-seen={place === undefined || place.isWhole || isOpen || undefined}
      data-format={format}
      data-noted={codeNote !== undefined || undefined}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !isOpen) return;
        event.stopPropagation();
        change(false);
      }}
    >
      <div className="ui-till-card__stage">
        {/* Card and slip are one body and give way together. */}
        <div className={`ui-till-card__body ${pressClass}`}>
          <button
            type="button"
            className="ui-till-card__card ui-touch"
            aria-expanded={isOpen}
            aria-controls={slip}
            onClick={() => change(!isOpen)}
          >
            <CardFace {...rest} tilt={false}>
              {children}
            </CardFace>
          </button>
          <div
            id={slip}
            className={`ui-till-card__slip light ui-lined ${pressApartClass}`}
            inert={!isOpen}
          >
            <div className="ui-till-card__sheet">
              <div className="ui-till-card__code">
                <ScanCode value={code} format={format} />
              </div>
              <CodeNumber
                number={number}
                {...(groups && { groups })}
                {...(copyLabel !== undefined && { copyLabel })}
                {...(copiedLabel !== undefined && { copiedLabel })}
              />
              {codeNote !== undefined && (
                <p className="ui-till-card__note">{codeNote}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface CardWalletProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue"
> {
  /** The `value` of the currently pulled-out card, or `undefined` when all cards are tucked in. */
  readonly value?: string | undefined;
  /** The `value` of the card pulled out initially, when uncontrolled. */
  readonly defaultValue?: string;
  /** Called with the newly pulled-out card value, or `undefined` when returned to the wallet. */
  readonly onValueChange?: (value: string | undefined) => void;
  /** Content on the front pocket, such as a button to link another card. Omit it to hide the pocket. */
  readonly action?: ReactNode;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Direct `MemberCard`, `GiftCard`, or `TillCard` children, each with a `value`. */
  readonly children: ReactNode;
}

// Cards one behind the other, of which the heads are seen. The one that is pressed rises out with its code, and the
// others go down with the pocket and stay within reach.
export function CardWallet({
  value: givenValue,
  defaultValue,
  onValueChange,
  action,
  label,
  className,
  style,
  children,
  ...rest
}: CardWalletProps) {
  const words = useUiText(tillTexts, { wallet: label });
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = onValueChange === undefined ? ownValue : givenValue;
  const wallet = useMemo<Wallet>(
    () => ({
      value,
      onValueChange: (next) => {
        setOwnValue(next);
        onValueChange?.(next);
      },
    }),
    [value, onValueChange],
  );
  const cards = Children.toArray(children);
  const valueOf = (card: ReactNode) =>
    (card as { readonly props?: { readonly value?: string } }).props?.value;
  const drawn = cards.findIndex(
    (card) => value !== undefined && valueOf(card) === value,
  );
  const last =
    action === undefined
      ? cards.findLastIndex((_, at) => at !== drawn)
      : undefined;
  const drawnCard = cards[drawn] as
    { readonly props: Pick<TillCardProps, "format" | "codeNote"> } | undefined;
  return (
    <Wallet value={wallet}>
      <div
        role="group"
        aria-label={words.wallet}
        {...rest}
        className={classes("ui-card-wallet", className)}
        style={{ ...style, "--cards": cards.length } as CSSProperties}
        data-drawn={drawn >= 0 || undefined}
        data-format={drawnCard?.props.format}
        data-bare={action === undefined || undefined}
        data-noted={drawnCard?.props.codeNote !== undefined || undefined}
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          rest.onKeyDown?.(event);
          if (event.key === "Escape" && drawn >= 0)
            wallet.onValueChange(undefined);
        }}
      >
        <div className="ui-card-wallet__stage">
          <div className="ui-card-wallet__cards">
            {cards.map((card, at) => (
              <Place
                key={valueOf(card) ?? at}
                value={{
                  behind: drawn >= 0 && at > drawn ? at - 1 : at,
                  isWhole: at === last,
                }}
              >
                {card}
              </Place>
            ))}
          </div>
          {action !== undefined && (
            <div className="ui-card-wallet__pocket ui-lined">{action}</div>
          )}
        </div>
      </div>
    </Wallet>
  );
}
