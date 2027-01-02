# copy-button

Button that copies text to the clipboard and shows a checkmark, icon-only or with a label.

```sh
npx @fang2hou/mochi@latest add copy-button
```

Files: `copy-button.tsx`, `copy-button.css`. Comes with: `feedback`, `icon`, `part`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `CopyButton`
  - `text: string | (() => string)`: String to copy, or a function invoked on press for large or dynamic text.
  - `tone?: "plain" | "quiet"`: Background style: `quiet` always shows a subtle background, while `plain` shows one only on hover.
  - `labelled?: boolean`: Displays a visible text label next to the copy icon.
  - `label?: string`: Overrides the default label of the copy button.
  - `copyingLabel?: string`: Overrides the default text for the copying state.
  - `copiedLabel?: string`: Overrides the default text for the copied confirmation state.
  - `failedLabel?: string`: Overrides the default text for the copy failure state.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
