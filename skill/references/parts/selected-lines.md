# selected-lines

The lines a selection covers, and which of their corners are round; used by `selection-drawing`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz selected-lines
```

Files: `selected-lines.ts`.

Also exports: `linesOf(pieces: Iterable<SelectedLine>): SelectedLine[]`, `roundCornersOf( line: SelectedLine, above?: SelectedLine, below?: SelectedLine, ): readonly boolean[]`.
