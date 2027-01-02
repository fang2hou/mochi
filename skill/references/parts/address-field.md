# address-field

A postal address as on an envelope: postal code, places and number on one line, and building, with data from `source` for `japan` or `china`.

Not for: a single place name from a list (`combobox`), or a free-form address (`textarea`).

```sh
npx @fang2hou/mochi@latest add address-field
```

Files: `address-field.tsx`. Comes with: `address-building`, `address-places`, `address-postal-code`, `address-root`.

## Components

- `AddressField`: plus the props of `<div>`
  - `postalCode?: boolean`: Asks for the postal code. Without it the `country` decides.
  - `label?: ReactNode`: The label over the line with the places and the number.
  - `description?: ReactNode`: What to know before typing, below the line with the places. An error takes its place.
  - `postalCodeDescription?: ReactNode`: What to know before typing the postal code, below its field.
  - `postalCodeError?: string`: What is wrong with the postal code, shown below its field.
  - `error?: string`: What is wrong with the places or the number, shown below their line.
  - `buildingError?: string`: What is wrong with the building, shown below its field.
  - `buildingPlaceholder?: string`: An example in the empty field for the building.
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
