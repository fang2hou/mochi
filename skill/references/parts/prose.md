# prose

Running text from plain HTML elements, as a Markdown renderer writes them: headings, lists, quotes, tables, code, images, and footnotes, with line height and measure set per language. `size="compact"` is the size of chat messages, which use the same rules. Give `ProseTable` to the renderer for `table`, so that wide tables scroll. `ProseCitations` turns `[1]` in the text into an `InlineCitation`, also while it streams and inside `MessageContent`; with a renderer, put a second one around the children of its `p` and `li`, in components defined once outside yours.

Not for: interface text, or a message in a chat (`message` includes it).

```sh
npx @fang2hou/mochi@latest add prose
```

Files: `prose.tsx`, `prose.css`. Comes with: `citation`, `citation-marks`, `glide`, `part`, `scroll-area`, `ui-text`.

## Components

- `Prose`: plus the props of `<div>`
  - `size?: ProseSize`: Use `regular` for articles, or `compact` for chat messages and in-app notes.
- `ProseTable`: plus the props of `<table>`
  - `label?: string`: The accessible name describing what the table shows.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes smoothly over it.
- `ProseCitations`
  - `sources?: readonly Source[]`: The sources in the order of their numbers, so `[1]` is the first. A number without a source is left out. Inside another `ProseCitations` it defaults to the sources of that one.
  - `children?: ReactNode`: Text or plain elements such as `p`, `li`, and `strong` with `[1]`, `[1][2]`, or `[1, 2]` in their text. Inside your own components, such as those of a Markdown renderer, wrap the children in another `ProseCitations`.

## Types

- `ProseSize`: `"regular" | "compact"`
- `Source`: `{ title: string; place: string; excerpt?: string; href?: string }`

## Sample

```tsx
<Prose>
  <Markdown components={{ table: ProseTable }}>{article}</Markdown>
</Prose>;

const cited = {
  p: ({ children }) => (
    <p>
      <ProseCitations>{children}</ProseCitations>
    </p>
  ),
  li: ({ children }) => (
    <li>
      <ProseCitations>{children}</ProseCitations>
    </li>
  ),
};
<MessageContent>
  <ProseCitations sources={sources}>
    <Markdown components={cited}>{answer}</Markdown>
  </ProseCitations>
</MessageContent>;
```
