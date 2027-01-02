# search-field

Search or filter input with a clear button.

```sh
npx @fang2hou/mochi@latest add search-field
```

Files: `search-field.tsx`, `search-field.css`. Comes with: `field-box`, `icon`, `input`, `is-composing`, `part`, `press`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `SearchField`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `label?: string`: Overrides the default accessible name.
  - `clearLabel?: string`: Overrides the default label of the clear button.
  - `value?: string`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the current text on Enter, ignoring Enter presses that finish IME composition.
  - `className?: string`: CSS classes added to the outer field wrapper; use `inputClassName` for the inner input.
  - `style?: React.CSSProperties`: Inline styles applied to the outer field wrapper.
  - `inputClassName?: string`: Adds CSS classes to the inner text input element.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { SearchField } from "./search-field";

<SearchField style={{ width: 260 }} />;
```
