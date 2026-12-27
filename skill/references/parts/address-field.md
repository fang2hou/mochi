# address-field

A postal address in one field, entered by postal code, level-by-level selection, typing, or paste, backed by an app-provided `source` for `japan` or `china`.

Not for: a single place name from a list (`combobox`), or a free-form address (`textarea`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-field
```

Files: `address-field.tsx`, `address-field.css`. Comes with: `address`, `address-lines`, `address-panel`, `address-path`, `anchored-popover`, `announcement`, `beside`, `field`, `field-box`, `icon`, `is-composing`, `locale`, `part`, `presence`, `press`, `shimmer-text`, `spinner`, `ui-text`, `use-address`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `AddressField`: `label?: ReactNode`, `description?: ReactNode`, `error?: string`, `size?: "large" | "regular"`, `disabled?: boolean`, `required?: boolean`, `autoComplete?: string`, `streetLabel?: string`, `streetPlaceholder?: string`, `buildingLabel?: string`, `buildingPlaceholder?: string`, `texts?: Texts`, `country: AddressCountry`, `source: AddressSource`, `value?: AddressValue`, `defaultValue?: AddressValue`, `onValueChange?: (value: AddressValue) => void`; plus the props of `<div>`
  - `autoComplete`: What goes before the tokens for the browser, such as "shipping", or "off".

## Types

- `Texts`: `Readonly<Partial<Record<keyof typeof texts.ja, string>>>`

## Sample

```tsx
const places: AddressSource = {
  children: (path) => getJson("/places", { below: path.at(-1)?.id }),
  lookUp: (code, signal) => getJson("/codes/" + code, { signal }),
  search: (text, signal) => getJson("/places", { text, signal }),
};

<AddressField
  country={japan}
  source={places}
  value={address}
  onValueChange={setAddress}
/>;
```
