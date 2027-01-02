# textarea

Multi-line text that grows with content.

```sh
npx @fang2hou/mochi@latest add textarea
```

Files: `textarea.tsx`, `textarea.css`. Comes with: `field-box`, `is-composing`, `part`, `scroll-area`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Textarea`: plus the props of `<textarea>`
  - `value?: string`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `minRows?: number`: Minimum height in text lines, auto-expanding with input up to `maxRows`.
  - `maxRows?: number`: Maximum height in text lines before the input scrolls internally.
  - `header?: ReactNode`: Content above the input area, such as attached files.
  - `cover?: ReactNode`: Read-only overlay rendered line-for-line in place of the text while editing is disabled.
  - `footer?: ReactNode`: Bottom bar below the text for character counts, hints, or actions.
  - `onSubmit?: (value: string) => void`: Called with the current text on Ctrl+Enter or ⌘+Enter, ignoring presses during IME composition.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `inputClassName?: string`: Adds CSS classes to the inner text input element.

## Sample

```tsx
import { Textarea } from "./textarea";

<Textarea
  aria-label="Notes"
  placeholder="Jot down a note"
  style={{ width: 440 }}
/>;
```
