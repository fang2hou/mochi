# transcript

Live voice transcript: finalized words at full contrast, interim or unspoken words muted.

```sh
npx @fang2hou/mochi@latest add transcript
```

Files: `transcript.tsx`, `transcript.css`. Comes with: `part`.

## Components

- `Transcript`: plus the props of `<span>`
  - `text: string`: Finalized text: confirmed speech recognition or words already spoken by the agent.
  - `rest?: string`: Dimmed trailing text: tentative recognition or upcoming agent speech.
