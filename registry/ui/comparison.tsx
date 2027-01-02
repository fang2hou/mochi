"use client";

import { Check, Minus } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useId,
} from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { Icon } from "./icon";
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
  // By the id of the item. `true` and `false` are drawn as a tick and a dash. One that is missing was not given by the
  // maker, and it says so.
  readonly values: Readonly<Record<string, ReactNode>>;
  // Which of them does best here. Leave it out where that is a matter of taste.
  readonly best?: string;
  // The heading it stands under with the other rows that name it.
  readonly group?: string;
}

export interface ComparisonProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Accessible name describing what is being compared. Read by screen readers. */
  readonly label: string;
  /** Two to four items to compare, ordered from left to right as columns. */
  readonly items: readonly ComparedItem[];
  /** Feature rows comparing values across every item, optionally organized by group. */
  readonly rows: readonly ComparedRow[];
  /** Identifier of the highlighted item, shading its column background. */
  readonly current?: string;
  /** Pins item headers while scrolling rows; set `--comparison-top` to offset for fixed headers above. */
  readonly stickyHead?: boolean;
  /** Overrides the default text for missing or unknown values. */
  readonly unknownText?: string;
  /** Overrides the default text for `true` boolean values. */
  readonly yesText?: string;
  /** Overrides the default text for `false` boolean values. */
  readonly noText?: string;
  /** Formats the toggle label that collapses identical rows, given the matching row count. */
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

// In the order in which they first come; the rows without a heading stand first.
function inGroups(rows: readonly ComparedRow[]) {
  const groups = new Map<string | undefined, ComparedRow[]>();
  if (rows.some(({ group }) => group === undefined)) groups.set(undefined, []);
  for (const row of rows)
    groups.set(row.group, [...(groups.get(row.group) ?? []), row]);
  return [...groups];
}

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
  stickyHead = false,
  unknownText,
  yesText,
  noText,
  alikeText,
  className,
  ...rest
}: ComparisonProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: { unknown: "情報なし", yes: "あり", no: "なし" },
      zh: { unknown: "暂无信息", yes: "支持", no: "不支持" },
      "zh-Hant": { unknown: "沒有資料", yes: "支援", no: "不支援" },
      ko: { unknown: "정보 없음", yes: "지원", no: "미지원" },
      fr: { unknown: "Non précisé", yes: "Oui", no: "Non" },
      en: { unknown: "No information", yes: "Yes", no: "No" },
    },
    { unknown: unknownText, yes: yesText, no: noText },
  );
  const alike = rows.filter((row) => isAlike(row, items));
  const apart = rows.filter((row) => !isAlike(row, items));
  const id = useId();
  const drawn = (value: ReactNode) => {
    if (typeof value !== "boolean") return value ?? text.unknown;
    return (
      <span className="ui-comparison__sign" data-no={!value || undefined}>
        <Icon icon={value ? Check : Minus} />
        <span className="ui-spoken">{value ? text.yes : text.no}</span>
      </span>
    );
  };
  return (
    <div
      {...rest}
      className={classes("ui-comparison", className)}
      data-sticky={stickyHead || undefined}
    >
      <table
        className="ui-comparison__table"
        aria-label={label}
        data-many={items.length > 3 || undefined}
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
        {inGroups(apart).map(([group, among], index) => (
          <tbody
            key={group ?? ""}
            aria-labelledby={group === undefined ? undefined : `${id}${index}`}
          >
            {group !== undefined && (
              <tr className="ui-comparison__group">
                <th id={`${id}${index}`} scope="rowgroup">
                  {group}
                </th>
                {items.map((item) => (
                  <td
                    key={item.id}
                    aria-hidden
                    data-current={item.id === current || undefined}
                  />
                ))}
              </tr>
            )}
            {among.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.label}</th>
                {items.map((item) => {
                  const value = row.values[item.id];
                  return (
                    <td
                      key={item.id}
                      className="ui-tabular"
                      data-current={item.id === current || undefined}
                      data-best={
                        (value !== undefined && row.best === item.id) ||
                        undefined
                      }
                      data-unknown={value === undefined || undefined}
                    >
                      {drawn(value)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      {alike.length > 0 && (
        <Collapsible className="ui-comparison__folded">
          <CollapsibleTrigger className="ui-comparison__fold">
            {(alikeText ?? textIn(alikeTexts, locale))(alike.length)}
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <dl className="ui-comparison__alike">
              {alike.map((row) => (
                <div key={row.id}>
                  <dt>{row.label}</dt>
                  <dd>{drawn(row.values[items[0]?.id ?? ""])}</dd>
                </div>
              ))}
            </dl>
          </CollapsiblePanel>
        </Collapsible>
      )}
    </div>
  );
}
