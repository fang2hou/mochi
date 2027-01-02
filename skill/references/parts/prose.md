# prose

Running text from plain HTML elements, as a Markdown renderer writes them: headings, lists, quotes, tables, code, images, and footnotes, with line height and measure set per language. `size="compact"` is the size of chat messages, which use the same rules. Give `ProseTable` to the renderer for `table`, so that wide tables scroll.

Not for: interface text, or a message in a chat (`message` includes it).

```sh
npx @fang2hou/mochi@latest add prose
```

Files: `prose.tsx`, `prose.css`. Comes with: `glide`, `part`, `scroll-area`, `ui-text`.

## Components

- `Prose`: plus the props of `<div>`
  - `size?: ProseSize`: Use `regular` for articles, or `compact` for chat messages and in-app notes.
- `ProseTable`: plus the props of `<table>`
  - `label?: string`: The accessible name describing what the table shows.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes smoothly over it.

## Types

- `ProseSize`: `"regular" | "compact"`

## Sample

```tsx
<Prose>
  <Markdown components={{ table: ProseTable }}>{article}</Markdown>
</Prose>
```
