# address-building

Renders the optional building and room field inside `Address`.

```sh
npx @fang2hou/mochi@latest add address-building
```

Files: `address-building.tsx`. Comes with: `address-filled`, `address-root`, `field`, `input`, `locale`, `ui-text`.

## Components

- `AddressBuilding`
  - `label?: ReactNode`: The label over the field; without it the built-in one for the building.
  - `note?: ReactNode`: Stands after the label, in place of the built-in “optional”.
  - `placeholder?: string`: An example in the empty field.
  - `error?: string`: What is wrong with the building, shown below the field.
