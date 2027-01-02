# search-field

Search or filter input with a clear button.

```sh
npx @fang2hou/mochi@latest add search-field
```

Files: `search-field.tsx`, `search-field.css`. Comes with: `field-box`, `icon`, `input`, `is-composing`, `part`, `press`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `SearchField`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `clearLabel?: string`: Your own words for the button that empties the field.
  - `value?: string`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the text on Enter, but not when Enter only ends a conversion of the input method.
  - `className?: string`: Adds classes to the frame; `inputClassName` is for the text in it.
  - `style?: React.CSSProperties`: Inline styles for the frame of the field.
  - `inputClassName?: string`: Adds classes to the text in the field.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { SearchField } from "./search-field";

<SearchField style={{ width: 260 }} />;
```
