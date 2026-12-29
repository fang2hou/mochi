# postal-code-field

Standalone postal code input with 〒, numeric keyboard, automatic hyphen, full-width digit normalization, and paste support, without looking anything up.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz postal-code-field
```

Files: `postal-code-field.tsx`, `postal-code-field.css`. Comes with: `address`, `address-japan`, `field`, `field-box`, `glide`, `icon`, `part`, `postal-code`, `postal-icon`, `presence`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PostalCodeField`: `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `onAddress?: (text: string) => void`, `country?: AddressCountry`, `label?: ReactNode`, `note?: ReactNode`, `description?: ReactNode`, `error?: string`, `size?: "large" | "regular"`, `disabled?: boolean`, `required?: boolean`, `loading?: boolean`, `name?: string`, `autoComplete?: string`, `className?: string`, `ref?: Ref<HTMLInputElement>`, `boxRef?: Ref<HTMLSpanElement>`
  - `value`: As the country writes it: "150-0001".
  - `onValueChange`: Also with a code that is not whole yet.
  - `onAddress`: A whole address was pasted into it. Without this only its code is taken.
  - `note`: Stands after the label: 任意, a badge.
