# time-format

Locale-aware clock times, durations, and dates.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz time-format
```

Files: `time-format.ts`. Comes with: `locale`, `time-zone`.

Also exports: `formatDigits(value: number, locale: string, width = 1): string`, `weekdayName(weekday: number, locale: string): string`, `weekdayLetters(locale: string): number`, `formatClock( epochMs: number, locale = "en", timeZone?: TimeZone, ): string`, `formatSpokenClock( epochMs: number, locale = "en", timeZone?: TimeZone, ): string`, `formatElapsed(ms: number, locale = "en"): string`, `formatMinutes(ms: number, locale = "en"): string`, `formatDuration(ms: number, locale = "en"): string`, `formatSeconds(ms: number, locale = "en"): string`, `formatDate( epochMs: number, locale = "en", { year = false, month = "short", weekday = false, timeZone, }: DateFormatOptions = {}, ): string`, `formatDateRange( fromMs: number, toMs: number, locale = "en", ): string`, `formatMonth( year: number, month: number, locale = "en", ): string`.
