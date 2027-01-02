# transcript

Live voice transcript: finalized words at full contrast, interim or unspoken words muted.

```sh
npx @fang2hou/mochi@latest add transcript
```

Files: `transcript.tsx`, `transcript.css`. Comes with: `part`.

## Components

- `Transcript`: plus the props of `<span>`
  - `text: string`: The words that are settled: recognised for good, or already said by the agent.
  - `rest?: string`: The quieter words after them: still uncertain, or still to be said.
