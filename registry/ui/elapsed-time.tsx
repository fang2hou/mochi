"use client";

import { type ComponentProps, useEffect, useState } from "react";
import { classes } from "./part";
import { whilePageSeen } from "./seen";
import { formatElapsed, formatMinutes } from "./time-format";
import { useUiLocale } from "./ui-text";

const written = {
  seconds: { every: 1000, format: formatElapsed },
  minutes: { every: 60_000, format: formatMinutes },
};

export interface ElapsedTimeProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The moment it counts from, in milliseconds since 1970. */
  readonly since: number;
  /** The moment the time stands still, such as a pause. Without it the clock runs. */
  readonly until?: number;
  /** `seconds` for a running clock, `minutes` for whole minutes in words, such as 12 min. */
  readonly unit?: "seconds" | "minutes";
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
  readonly locale?: string;
}

export function ElapsedTime({
  since,
  until,
  unit = "seconds",
  locale: givenLocale,
  className,
  ...rest
}: ElapsedTimeProps) {
  const locale = useUiLocale(givenLocale);
  const { every, format } = written[unit];
  const [now, setNow] = useState(Date.now);

  // Each tick is aimed at the next full second or minute, so none is skipped or shown twice.
  useEffect(() => {
    if (until !== undefined) return undefined;
    return whilePageSeen(() => {
      let timer = 0;
      const tick = () => {
        const current = Date.now();
        setNow(current);
        const past = (((current - since) % every) + every) % every;
        timer = window.setTimeout(tick, every - past);
      };
      tick();
      return () => window.clearTimeout(timer);
    });
  }, [since, until, every]);

  return (
    <span
      role="timer"
      lang={givenLocale}
      {...rest}
      className={classes("ui-tabular", className)}
    >
      {format((until ?? now) - since, locale)}
    </span>
  );
}
