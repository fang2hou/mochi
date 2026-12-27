"use client";

import { RotateCw } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { encode } from "uqr";
import { useAnnouncement } from "./announcement";
import { Button } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { softCode } from "./soft-code";
import { formatElapsed } from "./time-format";
import { useNow } from "./use-now";
import { useUiLocale, useUiText } from "./ui-text";
import "./payment-code.css";

const codeTexts = {
  ja: {
    code: "支払い用QRコード",
    left: "残り",
    over: "コードの有効期限が切れました",
    renew: "コードを再発行",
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
    over: "此條碼已過期",
    renew: "重新產生條碼",
  },
  ko: {
    code: "결제용 QR 코드",
    left: "유효 시간",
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
  // What the code says, as the payment provider gives it.
  readonly value: string;
  // When it was made and until when it holds, in milliseconds.
  readonly since: number;
  readonly until: number;
  readonly onRenew?: () => void;
  // Beside the code, such as what to do with it.
  readonly children?: ReactNode;
  readonly label?: string;
  readonly leftLabel?: string;
  readonly overLabel?: string;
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
  const { size, path } = useMemo(() => {
    const { data } = encode(value, { ecc: "M", border: 0 });
    return { size: data.length, path: softCode(data) };
  }, [value]);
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
        <svg
          role="img"
          aria-label={words.code}
          className="ui-payment-code__drawing"
          viewBox={`0 0 ${size} ${size}`}
          fillRule="evenodd"
        >
          <path d={path} />
        </svg>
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
