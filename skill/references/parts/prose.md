# prose

Running text from plain HTML elements, as a Markdown renderer writes them: headings, lists, quotes, tables, code, images, and footnotes, with line height and measure set per language. `size="compact"` is the size of chat messages, which use the same rules. Give `ProseTable` to the renderer for `table`, so that wide tables scroll.

Not for: interface text, or a message in a chat (`message` includes it).

```sh
npx @fang2hou/mochi@latest add prose
```

Files: `prose.tsx`, `prose.css`. Comes with: `glide`, `part`, `scroll-area`, `ui-text`.

## Components

- `Prose`: plus the props of `<div>`
  - `size?: ProseSize`: `regular` for an article, `compact` for a message in a chat or a note inside an app.
- `ProseTable`: plus the props of `<table>`
  - `label?: string`: What the table shows, for a screen reader.
  - `wheelSideways?: boolean`: Lets an ordinary wheel move it sideways. Off by itself, so that one can scroll past it.

## Types

- `ProseSize`: `"regular" | "compact"`

## Sample

```tsx
<Prose>
  <Markdown components={{ table: ProseTable }}>{article}</Markdown>
</Prose>
```
