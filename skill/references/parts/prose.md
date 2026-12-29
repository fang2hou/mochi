# prose

Running text from plain HTML elements, as a Markdown renderer writes them: headings, lists, quotes, tables, code, images, and footnotes, with line height and measure set per language. `size="compact"` is the size of chat messages, which use the same rules. Give `ProseTable` to the renderer for `table`, so that wide tables scroll.

Not for: interface text, or a message in a chat (`message` includes it).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz prose
```

Files: `prose.tsx`, `prose.css`. Comes with: `glide`, `part`, `scroll-area`, `ui-text`.

## Components

- `Prose`: `size?: ProseSize`; plus the props of `<div>`
  - `size`: `compact` is the size of the messages in a chat and of a note inside an app.
- `ProseTable`: `label?: string`; plus the props of `<table>`
  - `label`: What it shows, for a screen reader.

## Types

- `ProseSize`: `"regular" | "compact"`

## Sample

```tsx
<Prose>
  <Markdown components={{ table: ProseTable }}>{article}</Markdown>
</Prose>
```
