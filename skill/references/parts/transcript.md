# transcript

Live voice transcript: finalized words at full contrast, interim or unspoken words muted.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/transcript
```

Files: `transcript.tsx`, `transcript.css`. Comes with: `part`.

## Components

- `Transcript`: `text: string`, `rest?: string`; plus the props of `<span>`
  - `text`: What is settled: the words that were recognised for good, or those the agent has said.
  - `rest`: What follows it and is quieter: words still uncertain, or still to be said.
