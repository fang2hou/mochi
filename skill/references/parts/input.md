# input

One line of text.

Not for: search (`search-field`), numbers (`number-field`), or edit-in-place titles (`inline-edit`).

```sh
npx @fang2hou/mochi@latest add input
```

Files: `input.tsx`. Comes with: `field-box`, `is-composing`, `part`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Input](https://base-ui.com/react/components/input).

## Components

- `Input`: `size?: FieldSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.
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
