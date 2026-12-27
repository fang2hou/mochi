"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { type ComponentProps, useId, useState } from "react";
import { Badge } from "./badge";
import { byEndPrice, endPrice, type OfferPart } from "./end-prices";
import { DrawnCheck } from "./feedback";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import "./price-offers.css";

export type { OfferPart } from "./end-prices";

export interface PriceOffer {
  readonly value: string;
  readonly shop: string;
  // What it says on the tag, before anything is added to it.
  readonly price: number;
  readonly parts?: readonly OfferPart[];
  // When it arrives, how it can be sent back.
  readonly note?: string;
  // It cannot be had there any more: "Sold out".
  readonly gone?: string;
}

export interface PriceOffersProps extends Omit<
  ComponentProps<"div">,
  "children" | "onChange" | "defaultValue"
> {
  readonly label: string;
  // In any order: the cheapest in the end stands first.
  readonly offers: readonly PriceOffer[];
  // How an amount is written; what comes off has its minus from here too.
  readonly format: (amount: number) => string;
  readonly value?: string | null;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  readonly disabled?: boolean;
  readonly itemLabel?: string;
  readonly cheapestText?: string;
}

// One thing at several shops, each with what is added and what comes off, so that the cheapest is so in the end.
export function PriceOffers({
  label,
  offers,
  format,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  itemLabel,
  cheapestText,
  className,
  ...rest
}: PriceOffersProps) {
  const text = useUiText(
    {
      ja: { item: "商品", cheapest: "実質最安" },
      zh: { item: "商品", cheapest: "到手最低" },
      "zh-Hant": { item: "商品", cheapest: "實付最低" },
      ko: { item: "상품", cheapest: "최종 최저가" },
      fr: { item: "Article", cheapest: "Le moins cher au final" },
      en: { item: "Item", cheapest: "Lowest total" },
    },
    { item: itemLabel, cheapest: cheapestText },
  );
  const order = byEndPrice(offers);
  const [own, setOwn] = useState(defaultValue);
  const chosen = value === undefined ? (own ?? order[0]?.value) : value;
  const id = useId();
  return (
    <RadioGroup
      aria-label={label}
      {...rest}
      className={classes("ui-price-offers", className)}
      value={chosen ?? null}
      disabled={disabled}
      onValueChange={(next) => {
        if (typeof next !== "string") return;
        setOwn(next);
        onValueChange?.(next);
      }}
    >
      {order.map((offer, place) => (
        <Radio.Root
          key={offer.value}
          value={offer.value}
          disabled={offer.gone !== undefined}
          aria-labelledby={`${id}-${offer.value} ${id}-${offer.value}-end`}
          aria-describedby={`${id}-${offer.value}-more`}
          className={`ui-price-offers__item ui-holder ui-lined ui-chrome ${pressClass}`}
          data-gone={offer.gone === undefined ? undefined : ""}
        >
          <span className="ui-price-offers__lines ui-ink-box">
            <span className="ui-price-offers__name">
              <span
                id={`${id}-${offer.value}`}
                className="ui-price-offers__shop"
              >
                {offer.shop}
              </span>{" "}
              {place === 0 && offer.gone === undefined && (
                <Badge>{text.cheapest}</Badge>
              )}
            </span>{" "}
            <span
              id={`${id}-${offer.value}-more`}
              className="ui-price-offers__more"
            >
              <span className="ui-price-offers__parts ui-tabular">
                <span>
                  {text.item} {format(offer.price)}{" "}
                </span>
                {offer.parts?.map((part) => (
                  <span key={part.label}>
                    {part.label} {format(part.amount)}{" "}
                  </span>
                ))}
              </span>
              {offer.note !== undefined && <span>{offer.note}</span>}
            </span>
          </span>{" "}
          <span
            id={`${id}-${offer.value}-end`}
            className="ui-price-offers__end ui-tabular"
          >
            {offer.gone ?? format(endPrice(offer))}
          </span>
          <span className="ui-price-offers__check">
            {offer.value === chosen && offer.gone === undefined && (
              <DrawnCheck size={16} />
            )}
          </span>
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
