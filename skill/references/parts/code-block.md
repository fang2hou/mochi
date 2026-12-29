# code-block

Code snippet with filename and copy button (`CodeBlock`), or a one-line command (`CodeCommand`).

Not for: keyboard shortcuts (`kbd`) or editable code.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz code-block
```

Files: `code-block.tsx`, `code-block.css`. Comes with: `copy-button`, `part`, `scroll-area`, `ui-text`.

## Components

- `CodeBlock`: `code: string`, `fileName?: string`, `children?: ReactNode`, `maxRows?: number`, `label?: string`, `copyLabel?: string`; plus the props of `<figure>`
  - `code`: What is shown and copied.
  - `children`: The same code painted by a highlighter of yours; `data-kind` on its spans (keyword, string, comment, constant, name) takes the colours of the tokens.
  - `maxRows`: Higher code scrolls inside.
  - `label`: For a screen reader, where no file name says what it is.
- `CodeCommand`: `command: string`, `label?: string`, `copyLabel?: string`; plus the props of `<div>`
  - `label`: For a screen reader, where no file name says what it is.
- `CodeLines`
- `CommandLine`

Also exports: `inOneLine`.

## Sample

```tsx
import { CodeBlock } from "./code-block";

<CodeBlock
  style={{ width: 640 }}
  code={`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`}
/>;
```
