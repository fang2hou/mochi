# selected-lines

The lines a selection covers, and which of their corners are round; used by `selection-drawing`.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/selected-lines
```

Files: `selected-lines.ts`.

Also exports: `linesOf(pieces: Iterable<SelectedLine>): SelectedLine[]`, `roundCornersOf( line: SelectedLine, above?: SelectedLine, below?: SelectedLine, ): readonly boolean[]`.
