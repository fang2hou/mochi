# inline-edit

Read-first text edited in place, such as a title or name.

Not for: a form (`input` in a `field`).

```sh
npx @fang2hou/mochi@latest add inline-edit
```

Files: `inline-edit.tsx`, `inline-edit.css`. Comes with: `is-composing`, `part`, `selection-drawing`, `use-joined-ref`.

## Components

- `InlineEdit`
  - `id?: string`: The input ID so an external label can reference it.
  - `label?: string`: The accessible name describing what is being edited.
  - `initial: string`: The starting text, which is also restored if editing is canceled.
  - `placeholder?: string`: Placeholder text shown while the input is empty.
  - `maxLength?: number`: The maximum allowed character count.
  - `focusOnMount?: boolean`: Focuses the input automatically when mounted.
  - `selectAll?: boolean`: Selects all text on focus so typing replaces it immediately.
  - `singleLine?: boolean`: Restricts input to a single line and saves on Enter.
  - `saveOnBlur?: boolean`: Saves automatically when focus leaves the field.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `ref?: Ref<HTMLTextAreaElement>`: Ref to the underlying textarea element.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `onSave?: (value: string) => void`: Called with the updated text when saved via Enter or blur.
  - `onCancel?: () => void`: Called when editing is canceled with Escape.

## Sample

```tsx
import { InlineEdit } from "./inline-edit";

<InlineEdit
  label="Meeting title"
  initial={text}
  selectAll
  onSave={(next) => {
    setEditing(false);
    if (next.trim() !== "") setText(next.trim());
  }}
  onCancel={() => setEditing(false)}
/>;
```
