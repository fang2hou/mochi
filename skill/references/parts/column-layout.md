# column-layout

Calculates how many `list` columns fit the container width, keeping the title and hiding trailing columns first.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/column-layout
```

Files: `column-layout.ts`.

Also exports: `tracksOf(columns: string | undefined): readonly Track[]`, `columnsWithin( tracks: readonly Track[], gap: number, room: number, ): number`.
