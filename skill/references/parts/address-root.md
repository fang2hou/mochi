# address-root

Provides the state and actions of `Address` to its compound parts.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address-root
```

Files: `address-root.tsx`, `address-root.css`. Comes with: `address`, `address-filled`, `address-texts`, `part`, `ui-text`, `use-address`, `use-form-value`, `use-joined-ref`.

## Components

- `Address`: `size?: "large" | "regular"`, `disabled?: boolean`, `required?: boolean`, `autoComplete?: string`, `name?: string`, `texts?: Partial<AddressTexts>`, `country: AddressCountry`, `source: AddressSource`, `value?: AddressValue`, `defaultValue?: AddressValue`, `onValueChange?: (value: AddressValue) => void`; plus the props of `<div>`
  - `autoComplete`: What goes before the tokens for the browser, such as "shipping", or "off".
  - `name`: The name in a form, which is sent `name.postalCode`, `name.places`, `name.street` and `name.building`.

Also exports: `useAddressContext(): AddressContextValue`.

## Types

- `AddressTexts`: `Readonly< Record<keyof typeof addressTexts.ja, string> >`
- `AddressSource`: `{ children: (path: AddressPath) => Promise<readonly AddressPlace[]>; lookUp?: ( code: string, signal: AbortSignal, ) => Promise<readonly AddressHit[]>; search?: ( text: string, signal: AbortSignal, within: AddressPath, ) => Promise<readonly AddressPath[]> }`
