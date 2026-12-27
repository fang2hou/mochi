import { useMemo } from "react";
import { useUiLocale } from "../../registry/ui/ui-text";

export interface WorkMoney {
  readonly write: (amount: number) => string;
  // With its sign, as a difference to something else.
  readonly differ: (amount: number) => string;
}

// Whole amounts in the money of the sample.
export function useWorkMoney(currency: string, sign: string): WorkMoney {
  const locale = useUiLocale();
  return useMemo(() => {
    const format = (signDisplay: "auto" | "exceptZero") => {
      const number = new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        currencyDisplay: "narrowSymbol",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
        signDisplay,
      });
      return (amount: number) =>
        number
          .formatToParts(amount)
          .map(({ type, value }) => {
            if (type === "currency") return sign;
            return type === "minusSign" ? "−" : value;
          })
          .join("");
    };
    return { write: format("auto"), differ: format("exceptZero") };
  }, [locale, currency, sign]);
}
