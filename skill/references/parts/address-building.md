# address-building

Renders the optional building and room field inside `Address`.

```sh
npx @fang2hou/mochi@latest add address-building
```

Files: `address-building.tsx`. Comes with: `address-filled`, `address-root`, `field`, `input`, `locale`, `ui-text`.

## Components

- `AddressBuilding`
  - `label?: ReactNode`: The label above the field. Defaults to the built-in building label.
  - `note?: ReactNode`: Content shown after the label, replacing the built-in “optional” note.
  - `placeholder?: string`: Example text shown when the field is empty.
  - `error?: string`: Validation error message for the building, shown below the field.
