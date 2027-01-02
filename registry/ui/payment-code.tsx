"use client";

import { RotateCw } from "lucide-react";
import { type ComponentProps, type ReactNode, useEffect, useRef } from "react";
import { useAnnouncement } from "./announcement";
import { Button } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { ScanCode } from "./scan-code";
import { formatElapsed } from "./time-format";
import { useNow } from "./use-now";
import { useUiLocale, useUiText } from "./ui-text";
import "./payment-code.css";

const codeTexts = {
  ja: {
    code: "支払い用QRコード",
    left: "残り",
    over: "コードの期限が切れました",
    renew: "新しいコードを取得",
  },
  zh: {
    code: "付款二维码",
    left: "剩余时间",
    over: "二维码已过期",
    renew: "刷新二维码",
  },
  "zh-Hant": {
    code: "付款 QR Code",
    left: "剩餘時間",
    over: "付款碼已過期",
    renew: "取得新付款碼",
  },
  ko: {
    code: "결제용 QR 코드",
    left: "남은 시간",
    over: "만료된 코드입니다",
    renew: "코드 다시 받기",
  },
  fr: {
    code: "QR code de paiement",
    left: "Expire dans",
    over: "Ce code a expiré",
    renew: "Nouveau code",
  },
  en: {
    code: "QR code for payment",
    left: "Expires in",
    over: "This code has expired",
    renew: "Get a new code",
  },
};

export interface PaymentCodeProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Raw payment payload string supplied by the payment provider. */
  readonly value: string;
  /** Timestamp when the code was issued, in milliseconds since the Unix epoch. */
  readonly since: number;
  /** Expiration timestamp in milliseconds since the Unix epoch, shown with a countdown progress bar. */
  readonly until: number;
  /** Called when the refresh button is clicked to request a new code. Omit it to hide the button. */
  readonly onRenew?: () => void;
  /** Companion content placed beside the code, such as scan instructions. */
  readonly children?: ReactNode;
  /** Overrides the default text for the accessible name of the code. */
  readonly label?: string;
  /** Overrides the default text for the remaining validity time. */
  readonly leftLabel?: string;
  /** Overrides the default text for an expired code. */
  readonly overLabel?: string;
  /** Overrides the default label of the refresh code button. */
  readonly renewLabel?: string;
}

// A code to pay with the telephone, dark on light on either side, for not every telephone reads the other way round.
export function PaymentCode({
  value,
  since,
  until,
  onRenew,
  label,
  leftLabel,
  overLabel,
  renewLabel,
  className,
  children,
  ...rest
}: PaymentCodeProps) {
  const words = useUiText(codeTexts, {
    code: label,
    left: leftLabel,
    over: overLabel,
    renew: renewLabel,
  });
  const locale = useUiLocale();
  const now = useNow(1000);
  const left = Math.max(0, until - now);
  const isOver = left <= 0;
  const { region, announce } = useAnnouncement();
  const wasOver = useRef(isOver);
  useEffect(() => {
    if (isOver && !wasOver.current) announce(words.over);
    wasOver.current = isOver;
  }, [isOver, announce, words.over]);
  return (
    <div
      {...rest}
      className={classes("ui-payment-code", className)}
      data-over={isOver || undefined}
    >
      <div className="ui-payment-code__plate ui-lined">
        <ScanCode
          format="qr"
          value={value}
          label={words.code}
          className="ui-payment-code__drawing"
        />
        <span className="ui-payment-code__renew" inert={!isOver}>
          {onRenew !== undefined && (
            <Button
              tone="primary"
              size="small"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={onRenew}
            >
              {words.renew}
            </Button>
          )}
        </span>
      </div>
      <div className="ui-payment-code__side">
        {children}
        <p className="ui-payment-code__time" role="timer">
          {isOver ? (
            words.over
          ) : (
            <>
              {words.left}{" "}
              <strong className="ui-tabular">
                {formatElapsed(left, locale)}
              </strong>
            </>
          )}
        </p>
        <span className="ui-payment-code__track" aria-hidden>
          <span
            style={{
              translate: `${(left / Math.max(1, until - since) - 1) * 100}% 0`,
            }}
          />
        </span>
      </div>
      {region}
    </div>
  );
}
