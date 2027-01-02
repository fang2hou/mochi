"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { Icon } from "./icon";
import { OrderSaving } from "./order-savings";
import { classes } from "./part";
import { RedeemCodeIcon } from "./payment-icons";
import { RedeemCode, type RedeemCodeProps, RemoveCode } from "./redeem-code";
import { TextMorph } from "./text-morph";
import "./order-code.css";

export interface OrderCodeProps extends Omit<
  RedeemCodeProps,
  "gain" | "showLabel" | "onRemove" | "className" | "style"
> {
  /** Row label shown before any code is applied, such as “Promo code”. */
  readonly name: string;
  /** Leading 20 px `Icon` or brand mark placed before the row label. */
  readonly mark?: ReactNode;
  /** Discount amount deducted by the code, in the `OrderSavings` currency. */
  readonly off: number;
  /** Remaining balance due after this deduction. */
  readonly left: number;
  /** Overrides the default text for the remaining balance due, using `{amount}` for the sum. */
  readonly leftLabel?: string;
  /** Called when the applied code is removed. */
  readonly onRemove: () => void;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

// The row of a code in `OrderSavings`: with its field until one holds, then the code itself with what it takes off.
export function OrderCode({
  name,
  mark = <Icon icon={RedeemCodeIcon} size={20} />,
  off,
  left,
  leftLabel,
  onRemove,
  className,
  ...field
}: OrderCodeProps) {
  const row = useRef<HTMLDivElement>(null);
  const isDone = field.state === "done";
  const wasDone = useRef(isDone);
  // The focus goes on to what has come in the place of the one that is gone.
  useEffect(() => {
    if (wasDone.current === isDone) return;
    wasDone.current = isDone;
    const focused = document.activeElement;
    const isOurs =
      focused === null ||
      focused === document.body ||
      row.current?.contains(focused);
    if (isOurs)
      row.current
        ?.querySelector<HTMLElement>(
          isDone ? ".ui-redeem-code__remove" : ".ui-redeem-code__field",
        )
        ?.focus({ preventScroll: true });
  }, [isDone]);
  return (
    <OrderSaving
      ref={row}
      className={classes("ui-order-code", className)}
      mark={mark}
      name={<TextMorph text={isDone ? field.value : name} />}
      off={isDone ? off : 0}
      left={left}
      {...(leftLabel !== undefined && { leftLabel })}
      open={!isDone}
      trailing={
        isDone && (
          <RemoveCode label={field.texts?.remove} onClick={() => onRemove()} />
        )
      }
    >
      <RedeemCode
        {...field}
        state={isDone ? "idle" : field.state}
        showLabel={false}
      />
    </OrderSaving>
  );
}
