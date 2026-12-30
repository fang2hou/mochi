# selection-drawing

Draws a selection behind its text with round corners and follows it in every frame; used by `inline-edit` and `round-selection`.

```sh
npx @fang2hou/mochi@latest add selection-drawing
```

Files: `selection-drawing.ts`, `selection-drawing.css`. Comes with: `selected-lines`.

Also exports: `drawSelection( layer: HTMLElement, range: Range | undefined, ): void`, `followSelection( pressed: HTMLElement | Document, paint: () => void, measure: () => void, ): () => void`.
