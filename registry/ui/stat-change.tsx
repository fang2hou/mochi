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
  /** The relative change; for example, 0.12 formats as +12% unless overridden by `format`. */
  readonly value: number;
  /** Indicates which direction is positive and receives the success color. By default, changes are styled neutrally. */
  readonly better?: "up" | "down";
  /** Formatting options passed to `Intl.NumberFormat`. */
  readonly format?: Intl.NumberFormatOptions;
  /** A brief comparison baseline, such as the prior period. */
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
