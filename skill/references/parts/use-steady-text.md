# use-steady-text

Shows the text of an answer evenly although a model sends it in lumps, at most 300 ms late.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz use-steady-text
```

Files: `use-steady-text.ts`. Comes with: `glide`, `steady-text`.

Also exports: `useSteadyText(text: string, writing: boolean): string`.
