# foot-in-view

Keeps the foot of a box in view while the box goes on below it, also across something that scrolls sideways; used by `card` and `code-changes`.

```sh
npx @fang2hou/mochi@latest add foot-in-view
```

Files: `foot-in-view.ts`. Comes with: `scroller-of`, `together`.

Also exports: `keepFootInView( foot: HTMLElement, box: HTMLElement, { least, gap }: FootPlace, ): () => void`.
