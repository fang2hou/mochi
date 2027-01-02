# stat-change

How a figure has changed, for `change` of `StatTile`. `value` is a share such as 0.12, unless `format` says otherwise, and `better` says whether up or down is good; without it the change is neutral.

Not for: the lines of a changed file (`file-changes`).

```sh
npx @fang2hou/mochi@latest add stat-change
```

Files: `stat-change.tsx`, `stat-change.css`. Comes with: `state-sign`, `text-morph`, `ui-text`.

## Components

- `StatChange`
  - `value: number`: The change; 0.12 is written +12%, unless `format` says otherwise.
  - `better?: "up" | "down"`: Which way is good, and so gets the colour of success. Without it a change is neither good nor bad.
  - `format?: Intl.NumberFormatOptions`: How the change is written, as options of `Intl.NumberFormat`.
  - `note?: ReactNode`: What it is compared with, in a few words.
