# elapsed-minutes

Live whole minutes elapsed since a given time.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/elapsed-minutes
```

Files: `elapsed-minutes.tsx`. Comes with: `part`, `time-format`, `ui-text`, `use-now`.

## Components

- `ElapsedMinutes`: `since: number`, `locale?: string`; plus the props of `<span>`
  - `locale`: For a part in another language than the page; without it the language of the page holds.
