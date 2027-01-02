# code-block

Code snippet with filename and copy button (`CodeBlock`), or a one-line command (`CodeCommand`).

Not for: keyboard shortcuts (`kbd`) or editable code.

```sh
npx @fang2hou/mochi@latest add code-block
```

Files: `code-block.tsx`, `code-block.css`. Comes with: `copy-button`, `part`, `scroll-area`, `ui-text`.

## Components

- `CodeBlock`: plus the props of `<figure>`
  - `code: string`: The code that is shown and copied.
  - `fileName?: string`: The name of the file, over the code.
  - `children?: ReactNode`: The same code coloured by a highlighter of yours. `data-kind` on its spans (`keyword`, `string`, `comment`, `constant`, `name`) gives them our colours.
  - `maxRows?: number`: The greatest height in lines. Longer code scrolls inside.
  - `label?: string`: What the code is, for a screen reader, where no file name says it.
  - `copyLabel?: string`: Your own words for the button that copies.
- `CodeCommand`: plus the props of `<div>`
  - `command: string`: The command that is shown and copied. Line breaks in it are shown as spaces.
  - `label?: string`: What the code is, for a screen reader, where no file name says it.
  - `copyLabel?: string`: Your own words for the button that copies.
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
