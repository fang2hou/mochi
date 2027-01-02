# copy-button

Button that copies text to the clipboard and shows a checkmark, icon-only or with a label.

```sh
npx @fang2hou/mochi@latest add copy-button
```

Files: `copy-button.tsx`, `copy-button.css`. Comes with: `feedback`, `icon`, `part`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `CopyButton`
  - `text: string | (() => string)`: What is copied. A function is asked at the press, for a text that is long or changes.
  - `tone?: "plain" | "quiet"`: `quiet` gives the button a ground of its own, `plain` shows it only under the pointer.
  - `labelled?: boolean`: Shows the word beside the icon.
  - `label?: string`: Your own words for the button that copies.
  - `copyingLabel?: string`: Your own words for the state while it copies.
  - `copiedLabel?: string`: Your own words for the state once it is copied.
  - `failedLabel?: string`: Your own words for the state when it could not be copied.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
