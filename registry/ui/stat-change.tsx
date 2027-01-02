"use client";

import type { ReactNode } from "react";
import { StateSign } from "./state-sign";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./stat-change.css";

const texts = {
  ja: { better: "改善", worse: "悪化" },
  zh: { better: "改善", worse: "恶化" },
  "zh-Hant": { better: "改善", worse: "惡化" },
  ko: { better: "개선", worse: "악화" },
  fr: { better: "mieux", worse: "moins bien" },
  en: { better: "better", worse: "worse" },
};

export interface StatChangeProps {
  /** The change; 0.12 is written +12%, unless `format` says otherwise. */
  readonly value: number;
  /** Which way is good, and so gets the colour of success. Without it a change is neither good nor bad. */
  readonly better?: "up" | "down";
  /** How the change is written, as options of `Intl.NumberFormat`. */
  readonly format?: Intl.NumberFormatOptions;
  /** What it is compared with, in a few words. */
  readonly note?: ReactNode;
}

export function StatChange({
  value,
  better,
  format = { style: "percent", maximumFractionDigits: 1 },
  note,
}: StatChangeProps) {
  const locale = useUiLocale();
  const text = useUiText(texts);
  const verdict =
    better === undefined || value === 0
      ? undefined
      : value > 0 === (better === "up")
        ? "better"
        : "worse";
  return (
    <span className="ui-stat-change">
      <span className="ui-stat-change__figure">
        {verdict !== undefined && (
          <StateSign
            tone={verdict === "better" ? "success" : "warning"}
            size={14}
          />
        )}
        <strong>
          <TextMorph
            text={new Intl.NumberFormat(locale, {
              signDisplay: "exceptZero",
              ...format,
            }).format(value)}
          />
        </strong>
        {verdict !== undefined && (
          <span className="ui-spoken">{text[verdict]}</span>
        )}
      </span>
      {note !== undefined && <span>{note}</span>}
    </span>
  );
}
