# state-strip

One bar per day for the state of a service, as on a status page. `data` lists `{ day, state, note }` from the oldest day on, and `config` gives each state its label and tone. Trouble stands higher as well as in another color, and a narrow strip shows the latest days only.

Not for: figures over time (`chart`).

```sh
npx @fang2hou/mochi@latest add state-strip
```

Files: `state-strip.tsx`, `state-strip.css`. Comes with: `calendar-days`, `chart-reading`, `chart-shape`, `part`, `state-sign`, `time-format`, `together`, `tooltip`, `ui-text`.

## Components

- `StateStrip`: plus the props of `<figure>`
  - `data: readonly StripDay[]`: Daily status entries ordered oldest to newest. Truncates from the oldest end when space is tight.
  - `config: StripConfig`: Display names and tones keyed by the status identifiers used in `data`.
  - `label: string`: The accessible name describing what the daily strip tracks.
  - `noneLabel?: string`: Overrides the default text for a day with no recorded state.

## Types

- `StripDay`: `{ day: string; state: string | null; note?: ReactNode }`
- `StripConfig`: `Readonly< Record<string, { readonly label: string; readonly tone: StateTone }> >`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`
