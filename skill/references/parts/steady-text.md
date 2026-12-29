# steady-text

Works out how much of a text that comes in lumps is to be shown, for `use-steady-text`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz steady-text
```

Files: `steady-text.ts`.

Also exports: `latestMs`, `allShown`, `received`, `letOut(flow: Outflow, passed: number, now: number): Outflow`, `cutAt(text: string, shown: number): string`.
