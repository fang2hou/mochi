# stat-change

How a figure has changed, for `change` of `StatTile`. `value` is a share such as 0.12, unless `format` says otherwise, and `better` says whether up or down is good; without it the change is neutral.

Not for: the lines of a changed file (`file-changes`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz stat-change
```

Files: `stat-change.tsx`, `stat-change.css`. Comes with: `state-sign`, `text-morph`, `ui-text`.

## Components

- `StatChange`: `value: number`, `better?: "up" | "down"`, `format?: Intl.NumberFormatOptions`, `note?: ReactNode`
  - `value`: 0.12 is written +12%, unless `format` says otherwise.
  - `better`: Which way is good. Without it a change is neither good nor bad.
  - `note`: What it is compared with, in a few words.
