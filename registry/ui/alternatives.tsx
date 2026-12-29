"use client";

import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import { RadioGroup, RadioTile } from "./radio-group";
import { TextMorph } from "./text-morph";
import { useFormChoice } from "./use-form-value";

export interface Alternative {
  readonly value: string;
  readonly label: string;
  readonly note?: string;
  readonly differences?: readonly string[];
  readonly reason?: ReactNode;
  readonly recommended?: boolean;
  readonly gone?: string;
}

export interface AlternativesProps extends Omit<
  ComponentProps<"div">,
  "children" | "onChange" | "defaultValue"
> {
  readonly label: string;
  readonly items: readonly Alternative[];
  readonly value?: string | null;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  readonly name?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly recommendedText?: string;
}

/** @deprecated Use `RadioGroup` of `radio-group`, with a `RadioTile` for each item. */
export function Alternatives({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  recommendedText = "",
  className,
  ref,
  ...rest
}: AlternativesProps) {
  const { group } = useFormChoice({ value, defaultValue, onValueChange }, ref);
  return (
    <RadioGroup<string | null>
      aria-label={label}
      {...rest}
      {...group}
      className={classes("ui-alternatives", className)}
    >
      {items.map(({ label: name, differences, recommended, ...item }) => (
        <RadioTile
          key={item.value}
          differences={differences?.map((text, index) => (
            <TextMorph key={index} text={text} />
          ))}
          recommended={recommended && (recommendedText || true)}
          {...item}
        >
          {name}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}
