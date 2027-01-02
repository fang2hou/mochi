# postal-code-field

Standalone postal code input with 〒, numeric keyboard, automatic hyphen, full-width digit normalization, and paste support, without looking anything up.

```sh
npx @fang2hou/mochi@latest add postal-code-field
```

Files: `postal-code-field.tsx`, `postal-code-field.css`. Comes with: `address`, `address-japan`, `field`, `field-box`, `glide`, `icon`, `part`, `postal-code`, `postal-icon`, `presence`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PostalCodeField`
  - `value?: string`: Formatted postal code string matching the country's convention, such as `150-0001`.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the postal code on every change, including partial input.
  - `onAddress?: (text: string) => void`: Called with the full pasted string when a complete address is pasted. By default, only the postal code is extracted.
  - `country?: AddressCountry`: Target country determining expected digit count and automatic formatting.
  - `label?: ReactNode`: The label above the field. Defaults to the built-in postal code label.
  - `note?: ReactNode`: Content shown after the label, such as “optional” or a badge.
  - `description?: ReactNode`: Helper text shown before input. Replaced by any validation error.
  - `error?: string`: An error message for the postal code, shown below the field. By default, a code that is too short reports an error automatically.
  - `size?: "large" | "regular"`: Use `regular` in a form, or `large` when entering an address is the main task.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `loading?: boolean`: Indicates that the postal code is being looked up.
  - `name?: string`: The field name submitted with form data.
  - `autoComplete?: string`: The browser autocomplete token, such as `shipping postal-code` or `off`.
  - `className?: string`: Adds CSS classes to the root element.
  - `ref?: Ref<HTMLInputElement>`: A ref to the input element.
  - `boxRef?: Ref<HTMLSpanElement>`: A ref to the field wrapper element, such as for anchoring a popup.
