# address-postal-code

Renders the postal code inside `Address`, with what is said about it and the choice between several codes.

```sh
npx @fang2hou/mochi@latest add address-postal-code
```

Files: `address-postal-code.tsx`, `address-postal-code.css`. Comes with: `address`, `address-filled`, `address-root`, `address-texts`, `button`, `icon`, `locale`, `menu`, `postal-code-field`, `state-sign`, `ui-text`, `use-address`, `whole-numbers`. npm: `lucide-react@^1.91.0`.

## Components

- `AddressPostalCode`
  - `label?: ReactNode`: The label above the field. Defaults to the built-in postal code label.
  - `note?: ReactNode`: Content shown after the label, such as a badge.
  - `description?: ReactNode`: Helper text shown before input. Replaced by the resolved place name or a validation error.
  - `error?: string`: Validation error message shown below the field. By default, unrecognized postal codes report an error automatically.
