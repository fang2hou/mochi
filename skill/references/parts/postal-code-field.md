# postal-code-field

Standalone postal code input with 〒, numeric keyboard, automatic hyphen, full-width digit normalization, and paste support, without looking anything up.

```sh
npx @fang2hou/mochi@latest add postal-code-field
```

Files: `postal-code-field.tsx`, `postal-code-field.css`. Comes with: `address`, `address-japan`, `field`, `field-box`, `glide`, `icon`, `part`, `postal-code`, `postal-icon`, `presence`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PostalCodeField`
  - `value?: string`: The code as the country writes it, such as `150-0001`.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the code at every change, also while it is not whole yet.
  - `onAddress?: (text: string) => void`: Called with the text when a whole address was pasted. Without it only its code is taken.
  - `country?: AddressCountry`: The country whose codes are typed, which says how many digits there are and how they are written.
  - `label?: ReactNode`: The label over the field; without it the built-in one for the postal code.
  - `note?: ReactNode`: Stands after the label, such as “optional” or a badge.
  - `description?: ReactNode`: What to know before typing. An error takes its place.
  - `error?: string`: What is wrong with the code, shown below the field. Without it a code that is too short is reported by itself.
  - `size?: "large" | "regular"`: `regular` in a form, `large` for an address that is the whole task.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `loading?: boolean`: Shows that the code is being looked up.
  - `name?: string`: The name under which the form sends the value.
  - `autoComplete?: string`: The token for the browser, such as `shipping postal-code`, or `off`.
  - `className?: string`: Adds classes to its outermost element.
  - `ref?: Ref<HTMLInputElement>`: Leads to the field itself.
  - `boxRef?: Ref<HTMLSpanElement>`: Leads to the frame of the field, such as to hang a popup on it.
