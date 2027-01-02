"use client";

import { type ComponentProps, type CSSProperties, useMemo } from "react";
import { encode } from "uqr";
import { barCode } from "./bar-code";
import { classes } from "./part";
import { softCode } from "./soft-code";
import { useUiText } from "./ui-text";
import "./scan-code.css";

const scanTexts = {
  ja: { bar: "バーコード", qr: "QRコード" },
  zh: { bar: "条形码", qr: "二维码" },
  "zh-Hant": { bar: "條碼", qr: "QR Code" },
  ko: { bar: "바코드", qr: "QR 코드" },
  fr: { bar: "Code-barres", qr: "QR code" },
  en: { bar: "Barcode", qr: "QR code" },
};

export type ScanCodeFormat = "bar" | "qr";

export interface ScanCodeProps extends Omit<
  ComponentProps<"svg">,
  "children" | "format"
> {
  /** The encoded string read by a scanner. */
  readonly value: string;
  /** `bar` renders retail-compatible Code 128 for ASCII letters and digits; `qr` encodes arbitrary text. */
  readonly format?: ScanCodeFormat;
  /** Overrides the default text for the accessible name of the code. */
  readonly label?: string;
}

// A code for a scanner. It stands on a light ground on either side, for not every scanner reads the other way round, and
// a bar is so many half pixels wide, so no two of the same width come out unequal.
export function ScanCode({
  value,
  format = "bar",
  label,
  className,
  style,
  ...rest
}: ScanCodeProps) {
  const words = useUiText(scanTexts, { [format]: label });
  const { width, height, path } = useMemo(() => {
    if (format === "bar") return { ...barCode(value), height: 1 };
    const { data } = encode(value, { ecc: "M", border: 0 });
    return { width: data.length, height: data.length, path: softCode(data) };
  }, [value, format]);
  return (
    <svg
      role="img"
      aria-label={words[format]}
      preserveAspectRatio="none"
      {...rest}
      className={classes("ui-scan-code light", className)}
      data-format={format}
      style={{ "--code-modules": width, ...style } as CSSProperties}
      viewBox={`0 0 ${width} ${height}`}
      fillRule="evenodd"
    >
      <path d={path} />
    </svg>
  );
}
