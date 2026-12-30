# steady-text

Calculates how much streamed text `use-steady-text` should display.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz steady-text
```

Files: `steady-text.ts`.

Also exports: `latestMs`, `allShown`, `received`, `letOut(flow: Outflow, passed: number, now: number): Outflow`, `cutAt(text: string, shown: number): string`.
