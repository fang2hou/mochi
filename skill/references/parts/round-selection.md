# round-selection

Gives what is selected in a text round corners, over several lines too (`useRoundSelection`), as `inline-edit` does in its field.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz round-selection
```

Files: `round-selection.ts`, `round-selection.css`. Comes with: `selection-drawing`, `together`.

Also exports: `useRoundSelection( text: RefObject<HTMLElement | null>, { held = false }: RoundSelectionOptions = {}, ): void`.
