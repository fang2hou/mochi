# column-layout

Calculates how many `list` columns fit the container width, keeping the title and hiding trailing columns first.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz column-layout
```

Files: `column-layout.ts`.

Also exports: `tracksOf(columns: string | undefined): readonly Track[]`, `columnsWithin( tracks: readonly Track[], gap: number, room: number, ): number`.
