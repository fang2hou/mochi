# input

One line of text.

Not for: search (`search-field`), numbers (`number-field`), or edit-in-place titles (`inline-edit`).

```sh
npx @fang2hou/mochi@latest add input
```

Files: `input.tsx`. Comes with: `field-box`, `is-composing`, `part`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Input](https://base-ui.com/react/components/input).

## Components

- `Input`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `leading?: ReactNode`: Before the text, such as an icon or a currency sign.
  - `trailing?: ReactNode`: After the text, such as a unit or an icon button.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the text on Enter, but not when Enter only ends a conversion of the input method.
  - `className?: string`: Adds classes to the frame; `inputClassName` is for the text in it.
  - `style?: React.CSSProperties`: Inline styles for the frame of the field.
  - `inputClassName?: string`: Adds classes to the text in the field.
  - `value?: string | readonly string[] | number`, from Base UI: The value of the input.
  - `defaultValue?: string | number | readonly string[]`, from Base UI: The default value of the input.
  - `onValueChange?: (value: string, eventDetails: Input.ChangeEventDetails) => void`, from Base UI: Callback fired when the `value` changes.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { Input } from "./input";

<Input
  aria-label="Meeting name"
  placeholder="Enter meeting name"
  style={{ width: 280 }}
/>;
```
