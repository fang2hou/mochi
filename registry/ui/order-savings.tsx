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
  readonly total: number;
  // What is left to pay after all of them; `takeOff` works it out.
  readonly left: number;
  readonly currency: string;
  readonly locale?: string;
  readonly totalLabel?: string;
  readonly payLabel?: string;
  // `OrderSaving` elements, in the order in which they are taken off.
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
  // The sign of what is used, an `Icon` of 20 or a mark. It stands in one column with those of a `PaymentMethodList`.
  readonly mark: ReactNode;
  readonly name: ReactNode;
  readonly note?: ReactNode;
  // What it takes off, and what is left to pay after it.
  readonly off: number;
  readonly left: number;
  // Whether it is used. Without `onUsedChange` there is no switch.
  readonly used?: boolean;
  readonly onUsedChange?: (used: boolean) => void;
  readonly disabled?: boolean;
  readonly leftLabel?: string;
  // At the end of the row in the place of the switch, such as a button that takes it back.
  readonly trailing?: ReactNode;
  // Whether `children` are seen. By itself while it is used, or always without a switch.
  readonly open?: boolean;
  // How much of it is used, or the field for a code.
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
  readonly value: number;
  readonly onValueChange: (value: number) => void;
  // What is left to pay before the points.
  readonly left: number;
  readonly label?: string;
  readonly allLabel?: string;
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
