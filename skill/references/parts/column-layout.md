# column-layout

Finds how many columns of a `list` can be read in the room it has. The title stays, and the last columns go first.

```sh
npx shadcn@latest add fang2hou/mochi/column-layout
```

Files: `column-layout.ts`.

Also exports: `tracksOf(columns: string | undefined): readonly Track[]`, `columnsWithin( tracks: readonly Track[], gap: number, room: number, ): number`.
