# code-block

Code snippet with filename and copy button (`CodeBlock`), or a one-line command (`CodeCommand`).

Not for: keyboard shortcuts (`kbd`) or editable code.

```sh
npx @fang2hou/mochi@latest add code-block
```

Files: `code-block.tsx`, `code-block.css`. Comes with: `copy-button`, `part`, `scroll-area`, `ui-text`.

## Components

- `CodeBlock`: plus the props of `<figure>`
  - `code: string`: Raw source string displayed and copied to the clipboard.
  - `fileName?: string`: File name displayed in the header bar above the code.
  - `children?: ReactNode`: Pre-highlighted code elements; add `data-kind` (`keyword`, `string`, `comment`, `constant`, `name`) to spans to apply theme syntax colors.
  - `maxRows?: number`: Maximum visible line count before scrolling vertically.
  - `label?: string`: Accessible description of the snippet when no file name header is present. Read by screen readers.
  - `copyLabel?: string`: Overrides the default label of the copy button.
- `CodeCommand`: plus the props of `<div>`
  - `command: string`: Shell command displayed and copied; embedded newlines render as spaces.
  - `label?: string`: Accessible description of the snippet when no file name header is present. Read by screen readers.
  - `copyLabel?: string`: Overrides the default label of the copy button.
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
