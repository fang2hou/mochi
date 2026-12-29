# copy-button

Button that copies text to the clipboard and shows a checkmark, icon-only or with a label.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz copy-button
```

Files: `copy-button.tsx`, `copy-button.css`. Comes with: `feedback`, `icon`, `part`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `CopyButton`: `text: string | (() => string)`, `tone?: "plain" | "quiet"`, `labelled?: boolean`, `label?: string`, `copyingLabel?: string`, `copiedLabel?: string`, `failedLabel?: string`, `className?: string`, `style?: CSSProperties`
  - `text`: What lands in the clipboard; a function is asked at the press.
  - `labelled`: Shows the word beside the icon.
