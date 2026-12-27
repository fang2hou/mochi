"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { useUiLocale, useUiText } from "./ui-text";
import "./comparison.css";

export interface ComparedItem {
  readonly id: string;
  readonly label: string;
  readonly picture?: ReactNode;
}

export interface ComparedRow {
  readonly id: string;
  readonly label: string;
  // By the id of the item. One that is missing was not given by the maker, and it says so.
  readonly values: Readonly<Record<string, string | undefined>>;
  // Which of them does best here. Leave it out where that is a matter of taste.
  readonly best?: string;
}

export interface ComparisonProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  readonly label: string;
  // Two or three, in the order of the columns.
  readonly items: readonly ComparedItem[];
  readonly rows: readonly ComparedRow[];
  // The one that is chosen; its column has a ground.
  readonly current?: string;
  readonly unknownText?: string;
  readonly alikeText?: (count: number) => string;
}

const alikeTexts: ByLanguage<(count: number) => string> = {
  ja: (count) => `共通の${count}項目`,
  zh: (count) => `${count} 项相同`,
  "zh-Hant": (count) => `${count} 項相同`,
  ko: (count) => `공통 항목 ${count}개`,
  fr: (count) => (count === 1 ? "1 point commun" : `${count} points communs`),
  en: (count) =>
    count === 1 ? "1 matching detail" : `${count} matching details`,
};

const isAlike = (
  { values }: ComparedRow,
  items: readonly ComparedItem[],
): boolean => {
  const first = values[items[0]?.id ?? ""];
  return first !== undefined && items.every(({ id }) => values[id] === first);
};

// A few things side by side in what tells them apart. What they have in common is folded away under one line.
export function Comparison({
  label,
  items,
  rows,
  current,
  unknownText,
  alikeText,
  className,
  ...rest
}: ComparisonProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: { unknown: "記載なし" },
      zh: { unknown: "未标明" },
      "zh-Hant": { unknown: "未標示" },
      ko: { unknown: "정보 없음" },
      fr: { unknown: "Non précisé" },
      en: { unknown: "Not given" },
    },
    { unknown: unknownText },
  );
  const alike = rows.filter((row) => isAlike(row, items));
  const apart = rows.filter((row) => !isAlike(row, items));
  return (
    <div {...rest} className={classes("ui-comparison", className)}>
      <table
        className="ui-comparison__table"
        aria-label={label}
        style={{ "--items": items.length } as CSSProperties}
      >
        <thead>
          <tr>
            <td />
            {items.map((item) => (
              <th
                key={item.id}
                scope="col"
                data-current={item.id === current || undefined}
              >
                {item.picture !== undefined && (
                  <span className="ui-comparison__picture" aria-hidden>
                    {item.picture}
                  </span>
                )}
                {item.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {apart.map((row) => (
            <tr key={row.id}>
              <th scope="row">{row.label}</th>
              {items.map(({ id }) => {
                const value = row.values[id];
                return (
                  <td
                    key={id}
                    className="ui-tabular"
                    data-current={id === current || undefined}
                    data-best={
                      (value !== undefined && row.best === id) || undefined
                    }
                    data-unknown={value === undefined || undefined}
                  >
                    {value ?? text.unknown}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {alike.length > 0 && (
        <Collapsible>
          <CollapsibleTrigger>
            {(alikeText ?? textIn(alikeTexts, locale))(alike.length)}
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <dl className="ui-comparison__alike">
              {alike.map((row) => (
                <div key={row.id}>
                  <dt>{row.label}</dt>
                  <dd>{row.values[items[0]?.id ?? ""]}</dd>
                </div>
              ))}
            </dl>
          </CollapsiblePanel>
        </Collapsible>
      )}
    </div>
  );
}
