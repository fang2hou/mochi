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
  /** The start timestamp to count up from, in milliseconds since the Unix epoch. */
  readonly since: number;
  /** The timestamp at which counting stops, such as when paused. By default, the timer keeps running. */
  readonly until?: number;
  /** `seconds` for a live ticking clock, or `minutes` for whole minutes such as 12 min. */
  readonly unit?: "seconds" | "minutes";
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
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
