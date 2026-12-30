# selection-drawing

Draws a selection behind its text with round corners and follows it in every frame; used by `inline-edit` and `round-selection`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz selection-drawing
```

Files: `selection-drawing.ts`, `selection-drawing.css`. Comes with: `selected-lines`.

Also exports: `drawSelection( layer: HTMLElement, range: Range | undefined, ): void`, `followSelection( pressed: HTMLElement | Document, paint: () => void, measure: () => void, ): () => void`.
