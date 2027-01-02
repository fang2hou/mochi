# search-field

Search or filter input with a clear button.

```sh
npx @fang2hou/mochi@latest add search-field
```

Files: `search-field.tsx`, `search-field.css`. Comes with: `field-box`, `icon`, `input`, `is-composing`, `part`, `press`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `SearchField`: `label?: string`, `clearLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `size?: FieldSize`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { SearchField } from "./search-field";

<SearchField style={{ width: 260 }} />;
```
