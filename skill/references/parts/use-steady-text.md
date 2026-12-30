# use-steady-text

Displays a streamed reply at a steady rate even when the model sends it in chunks, with at most 300 ms of delay.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz use-steady-text
```

Files: `use-steady-text.ts`. Comes with: `glide`, `steady-text`.

Also exports: `useSteadyText(text: string, writing: boolean): string`.
