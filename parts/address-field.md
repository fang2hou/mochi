# address-field

A postal address as on an envelope: postal code, places and number on one line, and building, with data from `source` for `japan` or `china`.

Not for: a single place name from a list (`combobox`), or a free-form address (`textarea`).

```sh
npx @fang2hou/mochi@latest add address-field
```

Files: `address-field.tsx`. Comes with: `address-building`, `address-places`, `address-postal-code`, `address-root`.

## Components

- `AddressField`: plus the props of `<div>`
  - `postalCode?: boolean`: Shows the postal code field. By default, visibility follows the `country` rules.
  - `label?: ReactNode`: The label above the administrative places and street number row.
  - `description?: ReactNode`: Helper text shown below the places row before input. Replaced by any validation error.
  - `postalCodeDescription?: ReactNode`: Helper text shown below the postal code field before input.
  - `postalCodeError?: string`: Validation error message shown below the postal code field.
  - `error?: string`: Validation error message for the places or street number, shown below that row.
  - `buildingError?: string`: Validation error message shown below the building field.
  - `buildingPlaceholder?: string`: Example text shown when the building field is empty.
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

## Sample

```tsx
const places = addressFiles(japan, async (name) => {
  const answer = await fetch("/addresses/" + name + ".json");
  return answer.json();
});

<AddressField
  country={japan}
  source={places}
  value={address}
  onValueChange={setAddress}
/>;
```
