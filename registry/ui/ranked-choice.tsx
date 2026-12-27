"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { DrawnCheck } from "./feedback";
import { still } from "./glide";
import { Icon } from "./icon";
import { classes } from "./part";
import { tokenMs } from "./presence";
import { pressClass } from "./press";
import { type Criterion, ranked, type Scores } from "./ranking";
import { Skeleton } from "./skeleton";
import { Toggle } from "./toggle";
import { ToggleGroup } from "./toggle-group";
import { useUiText } from "./ui-text";
import "./ranked-choice.css";

export type { Criterion, Scores } from "./ranking";

export interface RankedOption {
  readonly value: string;
  readonly label: string;
  readonly price?: string;
  readonly picture?: ReactNode;
  readonly scores: Scores;
  // What the score stands for, by criterion: "52 dB". The one that counts more is seen first.
  readonly facts?: Readonly<Record<string, string>>;
  // Why it suits this person, in one sentence, and what speaks against it.
  readonly reason?: string;
  readonly drawback?: string;
}

export interface RankedChoiceProps extends Omit<
  ComponentProps<"div">,
  "children" | "onChange" | "defaultValue"
> {
  readonly label: string;
  // Three as a rule.
  readonly items: readonly RankedOption[];
  // Three to five, in the order in which their pieces lie in every strand.
  readonly criteria: readonly Criterion[];
  // Which of them count more.
  readonly counting?: readonly string[];
  readonly defaultCounting?: readonly string[];
  readonly onCountingChange?: (counting: string[]) => void;
  readonly value?: string | null;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  // One sentence on why this one leads now.
  readonly because?: ReactNode;
  // So many more are still being looked for.
  readonly pending?: number;
  readonly disabled?: boolean;
  readonly countingLabel?: string;
  readonly firstText?: string;
  readonly drawbackLabel?: string;
}

const placeNow = (row: HTMLElement) => {
  const [, y = "0"] = getComputedStyle(row).translate.split(" ");
  return row.offsetTop + (Number.parseFloat(y) || 0);
};

// Each row goes from where it is seen to its new place; one that rises passes over the others.
function useOvertaking(list: RefObject<HTMLElement | null>, order: string) {
  const places = useRef<ReadonlyMap<string, number>>(new Map());
  const before = useRef(order);
  const rows = () => [
    ...(list.current?.querySelectorAll<HTMLElement>("[data-option]") ?? []),
  ];
  const note = () => {
    places.current = new Map(
      rows().map((row) => [row.dataset["option"] ?? "", placeNow(row)]),
    );
  };
  useLayoutEffect(() => {
    if (before.current === order) return;
    before.current = order;
    const all = rows();
    const moves = all.map((row) => {
      const from = places.current.get(row.dataset["option"] ?? "");
      return from === undefined ? 0 : from - row.offsetTop;
    });
    if (still()) return;
    all.forEach((row, index) => {
      const by = moves[index] ?? 0;
      if (by === 0) return;
      const layer = by > 0 ? "2" : "1";
      row.animate(
        [
          { translate: `0px ${by}px`, zIndex: layer },
          { translate: "0px 0px", zIndex: layer },
        ],
        {
          duration: tokenMs("--duration-gentle", row.ownerDocument),
          easing: getComputedStyle(row).getPropertyValue("--spring-snappy"),
        },
      );
    });
  });
  return note;
}

// A few things to choose from, put in order by what counts to somebody. Under each lies a strand of as many pieces as
// there are criteria: what counts more swells in all of them, so one sees why one overtakes the other.
export function RankedChoice({
  label,
  items,
  criteria,
  counting,
  defaultCounting = [],
  onCountingChange,
  value,
  defaultValue,
  onValueChange,
  because,
  pending = 0,
  disabled = false,
  countingLabel,
  firstText,
  drawbackLabel,
  className,
  ...rest
}: RankedChoiceProps) {
  const text = useUiText(
    {
      ja: {
        counting: "重視すること",
        first: "おすすめ",
        drawback: "気になる点",
      },
      zh: { counting: "更看重什么", first: "推荐", drawback: "不足" },
      "zh-Hant": { counting: "更重視什麼", first: "推薦", drawback: "缺點" },
      ko: { counting: "더 중요한 점", first: "추천", drawback: "아쉬운 점" },
      fr: {
        counting: "Ce qui compte le plus",
        first: "Recommandé",
        drawback: "Inconvénient",
      },
      en: {
        counting: "What matters more",
        first: "Recommended",
        drawback: "Drawback",
      },
    },
    { counting: countingLabel, first: firstText, drawback: drawbackLabel },
  );
  const [ownCounting, setOwnCounting] = useState(defaultCounting);
  const [own, setOwn] = useState(defaultValue);
  const counts = counting ?? ownCounting;
  const order = ranked(items, criteria, counts);
  const chosen = value === undefined ? (own ?? order[0]?.item.value) : value;
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const note = useOvertaking(list, order.map(({ item }) => item.value).join());
  const shown = [
    ...criteria.filter((each) => counts.includes(each.id)),
    ...criteria.filter((each) => !counts.includes(each.id)),
  ];
  return (
    <div {...rest} className={classes("ui-ranked-choice", className)}>
      <div className="ui-ranked-choice__criteria">
        <span className="ui-ranked-choice__counting ui-chrome">
          {text.counting}
        </span>
        <ToggleGroup
          multiple
          label={text.counting}
          value={[...counts]}
          disabled={disabled}
          onValueChange={(next) => {
            note();
            setOwnCounting(next);
            onCountingChange?.(next);
          }}
        >
          {criteria.map((each) => (
            <Toggle key={each.id} value={each.id} size="small">
              {each.label}
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
      {because !== undefined && (
        <p className="ui-ranked-choice__because" aria-live="polite">
          <Icon icon={AgentIcon} size={16} />
          <span>{because}</span>
        </p>
      )}
      <RadioGroup
        ref={list}
        aria-label={label}
        className="ui-ranked-choice__list"
        value={chosen ?? null}
        disabled={disabled}
        onValueChange={(next) => {
          if (typeof next !== "string") return;
          setOwn(next);
          onValueChange?.(next);
        }}
      >
        {order.map(({ item, shares }, place) => (
          <Radio.Root
            key={item.value}
            value={item.value}
            data-option={item.value}
            aria-labelledby={`${id}-${item.value}`}
            aria-describedby={`${id}-${item.value}-more`}
            className={`ui-ranked-choice__item ui-lined ui-chrome ${pressClass}`}
          >
            {item.picture !== undefined && (
              <span className="ui-ranked-choice__picture" aria-hidden>
                {item.picture}
              </span>
            )}
            <span className="ui-ranked-choice__body">
              <span className="ui-ranked-choice__head">
                <span className="ui-ranked-choice__name">
                  <span
                    id={`${id}-${item.value}`}
                    className="ui-ranked-choice__label"
                  >
                    {item.label}
                  </span>{" "}
                  {place === 0 && pending === 0 && <Badge>{text.first}</Badge>}
                </span>
                {item.price !== undefined && (
                  <span className="ui-ranked-choice__price ui-tabular">
                    {item.price}
                  </span>
                )}
              </span>
              <span className="ui-ranked-choice__check">
                {item.value === chosen && <DrawnCheck size={16} />}
              </span>
              <span
                id={`${id}-${item.value}-more`}
                className="ui-ranked-choice__more"
              >
                <span className="ui-ranked-choice__strand" aria-hidden>
                  {criteria.map((each, index) => (
                    <span
                      key={each.id}
                      data-counts={counts.includes(each.id) || undefined}
                      style={{ "--share": shares[index] ?? 0 } as CSSProperties}
                    />
                  ))}
                </span>
                {item.facts !== undefined && (
                  <span className="ui-ranked-choice__facts ui-tabular">
                    {shown.map(
                      (each) =>
                        item.facts?.[each.id] !== undefined && (
                          <span
                            key={each.id}
                            data-counts={counts.includes(each.id) || undefined}
                          >
                            {item.facts[each.id]}{" "}
                          </span>
                        ),
                    )}
                  </span>
                )}
                {item.reason !== undefined && (
                  <span className="ui-ranked-choice__reason">
                    {item.reason}{" "}
                  </span>
                )}
                {item.drawback !== undefined && (
                  <span className="ui-ranked-choice__drawback">
                    <span className="ui-spoken">{text.drawback}</span>{" "}
                    {item.drawback}
                  </span>
                )}
              </span>
            </span>
          </Radio.Root>
        ))}
      </RadioGroup>
      {Array.from({ length: pending }, (_, index) => (
        <div key={index} className="ui-ranked-choice__pending" aria-hidden>
          <Skeleton width={72} height={72} radius="button" />
          <div>
            <Skeleton width="40%" />
            <Skeleton width="85%" />
          </div>
        </div>
      ))}
    </div>
  );
}
