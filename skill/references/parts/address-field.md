# address-field

A postal address as on an envelope: postal code, places and number on one line, and building, with data from `source` for `japan` or `china`.

Not for: a single place name from a list (`combobox`), or a free-form address (`textarea`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address-field
```

Files: `address-field.tsx`. Comes with: `address-building`, `address-places`, `address-postal-code`, `address-root`.

## Components

- `AddressField`: `postalCode?: boolean`, `label?: ReactNode`, `description?: ReactNode`, `postalCodeDescription?: ReactNode`, `postalCodeError?: string`, `error?: string`, `buildingError?: string`, `buildingPlaceholder?: string`, `size?: "large" | "regular"`, `disabled?: boolean`, `required?: boolean`, `autoComplete?: string`, `name?: string`, `texts?: Partial<AddressTexts>`, `country: AddressCountry`, `source: AddressSource`, `value?: AddressValue`, `defaultValue?: AddressValue`, `onValueChange?: (value: AddressValue) => void`; plus the props of `<div>`
  - `postalCode`: Whether the code is asked for; as the country has it unless it is said here.
  - `autoComplete`: What goes before the tokens for the browser, such as "shipping", or "off".
  - `name`: The name in a form, which is sent `name.postalCode`, `name.places`, `name.street` and `name.building`.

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
