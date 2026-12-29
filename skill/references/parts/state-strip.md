# state-strip

One bar per day for the state of a service, as on a status page. `data` lists `{ day, state, note }` from the oldest day on, and `config` gives each state its label and tone. Trouble stands higher as well as in another color, and a narrow strip shows the latest days only.

Not for: figures over time (`chart`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz state-strip
```

Files: `state-strip.tsx`, `state-strip.css`. Comes with: `calendar-days`, `chart-reading`, `chart-shape`, `part`, `state-sign`, `time-format`, `together`, `tooltip`, `ui-text`.

## Components

- `StateStrip`: `data: readonly StripDay[]`, `config: StripConfig`, `label: string`, `noneLabel?: string`; plus the props of `<figure>`
  - `data`: The oldest day first. Where there is no room for all of them the latest ones stay.
  - `label`: What the days are of, for a screen reader.

## Types

- `StripDay`: `{ day: string; state: string | null; note?: ReactNode }`
- `StripConfig`: `Readonly< Record<string, { readonly label: string; readonly tone: StateTone }> >`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`
