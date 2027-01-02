# input

One line of text.

Not for: search (`search-field`), numbers (`number-field`), or edit-in-place titles (`inline-edit`).

```sh
npx @fang2hou/mochi@latest add input
```

Files: `input.tsx`. Comes with: `field-box`, `is-composing`, `part`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Input](https://base-ui.com/react/components/input).

## Components

- `Input`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `leading?: ReactNode`: Content placed before the input text, such as an icon or currency symbol.
  - `trailing?: ReactNode`: Content placed after the input text, such as a unit or icon button.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the current text on Enter, ignoring Enter presses that finish IME composition.
  - `className?: string`: CSS classes added to the outer field wrapper; use `inputClassName` for the inner input.
  - `style?: React.CSSProperties`: Inline styles applied to the outer field wrapper.
  - `inputClassName?: string`: Adds CSS classes to the inner text input element.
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
