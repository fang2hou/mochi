# inline-edit

Read-first text edited in place, such as a title or name.

Not for: a form (`input` in a `field`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz inline-edit
```

Files: `inline-edit.tsx`, `inline-edit.css`. Comes with: `is-composing`, `part`, `selection-drawing`, `use-joined-ref`.

## Components

- `InlineEdit`: `id?: string`, `label?: string`, `initial: string`, `placeholder?: string`, `maxLength?: number`, `focusOnMount?: boolean`, `selectAll?: boolean`, `singleLine?: boolean`, `saveOnBlur?: boolean`, `className?: string`, `style?: CSSProperties`, `ref?: Ref<HTMLTextAreaElement>`, `onValueChange?: (value: string) => void`, `onSave?: (value: string) => void`, `onCancel?: () => void`

## Sample

```tsx
import { InlineEdit } from "./inline-edit";

<InlineEdit
  label="Meeting title"
  initial={text}
  singleLine
  selectAll
  onSave={(next) => {
    setEditing(false);
    if (next.trim() !== "") setText(next.trim());
  }}
  onCancel={() => setEditing(false)}
/>;
```
