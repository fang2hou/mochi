# address-root

Provides the state and actions of `Address` to its compound parts.

```sh
npx @fang2hou/mochi@latest add address-root
```

Files: `address-root.tsx`, `address-root.css`. Comes with: `address`, `address-filled`, `address-texts`, `part`, `ui-text`, `use-address`, `use-form-value`, `use-joined-ref`.

## Components

- `Address`: plus the props of `<div>`
  - `size?: "large" | "regular"`: The height of all inner inputs: `regular` for standard forms, or `large` when the address is the primary task.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `autoComplete?: string`: The browser autocomplete prefix, such as `shipping`, or `off` to disable autofill.
  - `name?: string`: The base form field name, submitted as `name.postalCode`, `name.places`, `name.street`, and `name.building`.
  - `texts?: Partial<AddressTexts>`: Overrides the default text for any built-in strings, keyed by name.
  - `country: AddressCountry`: The country configuration defining administrative levels, postal code rules, and address formatting.
  - `source: AddressSource`: The data source for administrative places, such as a service, file, or lookup table.
  - `value?: AddressValue`: The controlled address value.
  - `defaultValue?: AddressValue`: The initial address value, when uncontrolled.
  - `onValueChange?: (value: AddressValue) => void`: Called with the full address object whenever any part changes.

Also exports: `useAddressContext(): AddressContextValue`.

## Types

- `AddressTexts`: `Readonly< Record<keyof typeof addressTexts.ja, string> >`
- `AddressSource`: `{ children: (path: AddressPath) => Promise<readonly AddressPlace[]>; lookUp?: ( code: string, signal: AbortSignal, ) => Promise<readonly AddressHit[]>; search?: ( text: string, signal: AbortSignal, within: AddressPath, ) => Promise<readonly AddressPath[]> }`
