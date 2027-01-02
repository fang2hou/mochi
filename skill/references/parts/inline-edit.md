# inline-edit

Read-first text edited in place, such as a title or name.

Not for: a form (`input` in a `field`).

```sh
npx @fang2hou/mochi@latest add inline-edit
```

Files: `inline-edit.tsx`, `inline-edit.css`. Comes with: `is-composing`, `part`, `selection-drawing`, `use-joined-ref`.

## Components

- `InlineEdit`
  - `id?: string`: The id of the field, by which a label of your own finds it.
  - `label?: string`: What is edited, for a screen reader.
  - `initial: string`: The text it begins with, and goes back to when the edit is cancelled.
  - `placeholder?: string`: What stands there while the text is empty.
  - `maxLength?: number`: The greatest number of characters it takes.
  - `focusOnMount?: boolean`: Puts the caret in the field as soon as it is there.
  - `selectAll?: boolean`: Selects the whole text at the beginning, so that typing replaces it.
  - `singleLine?: boolean`: Keeps the text in one line; Enter then saves.
  - `saveOnBlur?: boolean`: Saves when the focus leaves the field.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `ref?: Ref<HTMLTextAreaElement>`: Leads to the field in which the text is written.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `onSave?: (value: string) => void`: Called with the text when it is saved by Enter or by leaving the field.
  - `onCancel?: () => void`: Called when Escape gives the edit up.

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
