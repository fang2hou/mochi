# address-root

Provides the state and actions of `Address` to its compound parts.

```sh
npx @fang2hou/mochi@latest add address-root
```

Files: `address-root.tsx`, `address-root.css`. Comes with: `address`, `address-filled`, `address-texts`, `part`, `ui-text`, `use-address`, `use-form-value`, `use-joined-ref`.

## Components

- `Address`: plus the props of `<div>`
  - `size?: "large" | "regular"`: The height of every field in it: `regular` in a form, `large` for an address that is the whole task.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `autoComplete?: string`: What goes before the tokens for the browser, such as `shipping`, or `off` to keep it from filling in.
  - `name?: string`: The name in a form, which is sent `name.postalCode`, `name.places`, `name.street` and `name.building`.
  - `texts?: Partial<AddressTexts>`: Your own words for any of the built-in texts, by their key.
  - `country: AddressCountry`: The country, which brings its levels, its postal code and how an address is written.
  - `source: AddressSource`: Where the places come from: a service, a file or a table.
  - `value?: AddressValue`: The address, where the app keeps it.
  - `defaultValue?: AddressValue`: The address it begins with.
  - `onValueChange?: (value: AddressValue) => void`: Called with the whole address whenever a part of it changes.

Also exports: `useAddressContext(): AddressContextValue`.

## Types

- `AddressTexts`: `Readonly< Record<keyof typeof addressTexts.ja, string> >`
- `AddressSource`: `{ children: (path: AddressPath) => Promise<readonly AddressPlace[]>; lookUp?: ( code: string, signal: AbortSignal, ) => Promise<readonly AddressHit[]>; search?: ( text: string, signal: AbortSignal, within: AddressPath, ) => Promise<readonly AddressPath[]> }`
