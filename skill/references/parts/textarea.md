# textarea

Multi-line text that grows with content.

```sh
npx @fang2hou/mochi@latest add textarea
```

Files: `textarea.tsx`, `textarea.css`. Comes with: `field-box`, `is-composing`, `part`, `scroll-area`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Textarea`: plus the props of `<textarea>`
  - `value?: string`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `minRows?: number`: The least height in lines. It grows with its text up to `maxRows`.
  - `maxRows?: number`: The greatest height in lines; after that the text scrolls.
  - `header?: ReactNode`: Over the text, such as the files that go with it.
  - `cover?: ReactNode`: Shown in place of the text, line for line, while nobody can write in the field.
  - `footer?: ReactNode`: A row below the text for a count, a hint or buttons.
  - `onSubmit?: (value: string) => void`: Called with the text on Ctrl+Enter or ⌘+Enter, never while an input method is converting.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `inputClassName?: string`: Adds classes to the text in the field.

## Sample

```tsx
import { Textarea } from "./textarea";

<Textarea
  aria-label="Notes"
  placeholder="Jot down a note"
  style={{ width: 440 }}
/>;
```
