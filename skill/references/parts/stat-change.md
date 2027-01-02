# stat-change

How a figure has changed, for `change` of `StatTile`. `value` is a share such as 0.12, unless `format` says otherwise, and `better` says whether up or down is good; without it the change is neutral.

Not for: the lines of a changed file (`code-changes`).

```sh
npx @fang2hou/mochi@latest add stat-change
```

Files: `stat-change.tsx`, `stat-change.css`. Comes with: `state-sign`, `text-morph`, `ui-text`.

## Components

- `StatChange`
  - `value: number`: The relative change; for example, 0.12 formats as +12% unless overridden by `format`.
  - `better?: "up" | "down"`: Indicates which direction is positive and receives the success color. By default, changes are styled neutrally.
  - `format?: Intl.NumberFormatOptions`: Formatting options passed to `Intl.NumberFormat`.
  - `note?: ReactNode`: A brief comparison baseline, such as the prior period.
