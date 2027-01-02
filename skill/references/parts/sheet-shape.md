# sheet-shape

Outline of a sheet that is one body with the lines of a sentence, and where it ends without cutting a line; used by `traced-text`.

```sh
npx @fang2hou/mochi@latest add sheet-shape
```

Files: `sheet-shape.ts`.

Also exports: `sheetShape( rows: readonly SheetRow[], radius: number, inner = radius, ): string`, `endsOfView( boxes: Iterable<ViewBox>, ): Pick<SheetRow, "top" | "bottom">`, `pastTheLine( bottom: number, lines: Iterable<Pick<SheetRow, "top" | "bottom">>, room: number, ): number`, `upToTheLine( limit: number, lines: Iterable<Pick<SheetRow, "top" | "bottom">>, room: number, ): number`.
