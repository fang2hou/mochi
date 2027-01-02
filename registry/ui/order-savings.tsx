"use client";

import {
  type ComponentProps,
  type ReactNode,
  createContext,
  use,
  useId,
  useMemo,
} from "react";
import { Button } from "./button";
import { Collapsible, CollapsiblePanel } from "./collapsible";
import { CountedAmount } from "./counted-amount";
import { formatMoney } from "./money-format";
import { NumberField } from "./number-field";
import { type PointsRule, mostPoints } from "./order-sums";
import { classes } from "./part";
import { pressWholeClass } from "./press";
import { Slider } from "./slider";
import { Switch } from "./switch";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./order-savings.css";

const savingTexts = {
  ja: {
    total: "合計",
    pay: "お支払い金額",
    left: "残り{amount}",
    points: "使うポイント",
    all: "使える分を使う",
    unit: "ポイント",
  },
  zh: {
    total: "合计",
    pay: "应付金额",
    left: "应付 {amount}",
    points: "使用积分",
    all: "用到上限",
    unit: "积分",
  },
  "zh-Hant": {
    total: "總計",
    pay: "應付金額",
    left: "還要付 {amount}",
    points: "使用點數",
    all: "用到上限",
    unit: "點",
  },
  ko: {
    total: "주문 금액",
    pay: "결제할 금액",
    left: "{amount} 남음",
    points: "사용할 포인트",
    all: "최대 포인트 사용",
    unit: "포인트",
  },
  fr: {
    total: "Total",
    pay: "Reste à payer",
    left: "{amount} à payer",
    points: "Points à utiliser",
    all: "Utiliser le maximum",
    unit: "points",
  },
  en: {
    total: "Total",
    pay: "Amount due",
    left: "{amount} due",
    points: "Points to use",
    all: "Use max points",
    unit: "points",
  },
};

interface Money {
  // A code such as `JPY` or `EUR`.
  readonly currency: string;
  readonly locale: string;
}

const Money = createContext<Money>({ currency: "JPY", locale: "ja" });

export interface OrderSavingsProps extends Omit<
  ComponentProps<"section">,
  "children"
> {
  /** Order subtotal before any discounts or credits are deducted. */
  readonly total: number;
  /** Final amount left to pay after all deductions, as computed by `takeOff`. */
  readonly left: number;
  /** The ISO currency code, such as `JPY` or `EUR`. */
  readonly currency: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
  /** Overrides the default text for the subtotal label. */
  readonly totalLabel?: string;
  /** Overrides the default text for the amount-due label. */
  readonly payLabel?: string;
  /** The `OrderSaving` rows, ordered as each deduction is applied. */
  readonly children: ReactNode;
}

// What lowers the sum of an order, one after another, between the sum and what is left to pay.
export function OrderSavings({
  total,
  left,
  currency,
  locale: givenLocale,
  totalLabel,
  payLabel,
  className,
  children,
  ...rest
}: OrderSavingsProps) {
  const locale = useUiLocale(givenLocale);
  const words = useUiText(
    savingTexts,
    { total: totalLabel, pay: payLabel },
    givenLocale,
  );
  const money = useMemo(() => ({ currency, locale }), [currency, locale]);
  return (
    <Money value={money}>
      <section {...rest} className={classes("ui-order-savings", className)}>
        <p className="ui-order-savings__line">
          <span>{words.total}</span>
          <span className="ui-order-savings__total ui-tabular">
            {formatMoney(total, money)}
          </span>
        </p>
        <div className="ui-order-savings__rows">{children}</div>
        <p className="ui-order-savings__line" aria-live="polite">
          <strong>{words.pay}</strong>
          <CountedAmount
            className="ui-order-savings__pay"
            value={left}
            currency={currency}
            locale={locale}
          />
        </p>
      </section>
    </Money>
  );
}

export interface OrderSavingProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Leading 20 px `Icon` or brand mark for the payment credit or discount. */
  readonly mark: ReactNode;
  /** Name of the deduction source, such as “Points” or a gift card name. */
  readonly name: ReactNode;
  /** Muted subtitle below the name, such as the available balance. */
  readonly note?: ReactNode;
  /** Amount deducted by this item. */
  readonly off: number;
  /** Remaining balance due after this deduction. */
  readonly left: number;
  /** Whether this deduction is applied; hides the toggle switch when `onUsedChange` is omitted. */
  readonly used?: boolean;
  /** Called with the new state when the row switch is toggled. Omit it to hide the switch. */
  readonly onUsedChange?: (used: boolean) => void;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Overrides the default text for the remaining balance due, using `{amount}` for the sum. */
  readonly leftLabel?: string;
  /** Custom trailing element rendered instead of the switch, such as a remove button. */
  readonly trailing?: ReactNode;
  /** Controls visibility of `children`. Defaults to open while applied, or always open when there is no switch. */
  readonly open?: boolean;
  /** Expanded controls configuring how much to apply, such as `PointsAmount` or a code input. */
  readonly children?: ReactNode;
}

export function OrderSaving({
  mark,
  name,
  note,
  off,
  left,
  used = false,
  onUsedChange,
  disabled = false,
  leftLabel,
  trailing,
  open,
  className,
  children,
  ...rest
}: OrderSavingProps) {
  const money = use(Money);
  const words = useUiText(savingTexts, { left: leftLabel }, money.locale);
  const names = useId();
  const hasSwitch = onUsedChange !== undefined;
  const Head = hasSwitch ? "label" : "div";
  return (
    <Collapsible
      {...rest}
      open={open ?? (!hasSwitch || used)}
      className={classes("ui-order-saving ui-lined", className)}
      data-used={off > 0 || undefined}
      data-disabled={disabled || undefined}
    >
      <Head
        className={classes(
          "ui-order-saving__head",
          hasSwitch &&
            `ui-order-saving__head--pressed ui-touch ${pressWholeClass}`,
        )}
      >
        <span className="ui-order-saving__mark ui-holds-sign">{mark}</span>
        <span className="ui-order-saving__text ui-ink-box" id={names}>
          <span className="ui-order-saving__name">{name}</span>
          {note !== undefined && (
            <span className="ui-order-saving__note">{note}</span>
          )}
        </span>
        <span
          className="ui-order-saving__sums ui-ink-box ui-tabular"
          data-off={off > 0 || undefined}
        >
          <span className="ui-order-saving__off">
            <TextMorph text={off > 0 ? formatMoney(-off, money) : ""} />
          </span>
          <span className="ui-order-saving__left">
            <TextMorph
              text={
                off > 0
                  ? words.left.replace("{amount}", formatMoney(left, money))
                  : ""
              }
            />
          </span>
        </span>
        {hasSwitch && (
          <Switch
            checked={used}
            disabled={disabled}
            aria-labelledby={names}
            onCheckedChange={(next) => onUsedChange(next)}
          />
        )}
        {trailing}
      </Head>
      {children !== undefined && (
        <CollapsiblePanel className="ui-order-saving__panel">
          {children}
        </CollapsiblePanel>
      )}
    </Collapsible>
  );
}

export interface PointsAmountProps extends PointsRule {
  /** Number of points currently redeemed. */
  readonly value: number;
  /** Called with the redeemed point count whenever it changes. */
  readonly onValueChange: (value: number) => void;
  /** Remaining order balance before points, capping the maximum points that can be applied. */
  readonly left: number;
  /** Overrides the default accessible label of the points input. */
  readonly label?: string;
  /** Overrides the default label of the use-all-points button. */
  readonly allLabel?: string;
  /** Overrides the default text for the unit shown after the point count. */
  readonly unit?: string;
}

// How many of the points are used: by hand, by a slider, or all that the order takes.
export function PointsAmount({
  value,
  onValueChange,
  left,
  balance,
  worth,
  step = 1,
  label,
  allLabel,
  unit,
}: PointsAmountProps) {
  const { locale } = use(Money);
  const words = useUiText(
    savingTexts,
    { points: label, all: allLabel, unit },
    locale,
  );
  const most = mostPoints(left, { balance, worth, step });
  const enter = (points: number) =>
    onValueChange(
      Math.min(most, Math.max(0, Math.round(points / step) * step)),
    );
  return (
    <div className="ui-points-amount">
      <div className="ui-points-amount__row">
        <NumberField
          label={words.points}
          className="ui-points-amount__field"
          value={Math.min(value, most)}
          min={0}
          max={most}
          step={step}
          locale={locale}
          unit={words.unit}
          steppers={false}
          onValueChange={(next) => enter(next ?? 0)}
        />
        <Button
          tone="ghost"
          disabled={value >= most}
          onClick={() => onValueChange(most)}
        >
          {words.all}
        </Button>
      </div>
      <Slider
        aria-label={words.points}
        value={Math.min(value, most)}
        min={0}
        max={Math.max(most, step)}
        step={step}
        disabled={most === 0}
        onValueChange={(next) => enter(next)}
      />
    </div>
  );
}
