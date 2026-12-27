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
  // What stands in the row until a code is in use, whose place it then takes.
  readonly name: string;
  readonly mark?: ReactNode;
  readonly off: number;
  readonly left: number;
  readonly leftLabel?: string;
  readonly onRemove: () => void;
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
