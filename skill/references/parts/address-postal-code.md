# address-postal-code

Renders the postal code inside `Address`, with what is said about it and the choice between several codes.

```sh
npx @fang2hou/mochi@latest add address-postal-code
```

Files: `address-postal-code.tsx`, `address-postal-code.css`. Comes with: `address`, `address-filled`, `address-root`, `address-texts`, `button`, `icon`, `locale`, `menu`, `postal-code-field`, `state-sign`, `ui-text`, `use-address`, `whole-numbers`. npm: `lucide-react@^1.91.0`.

## Components

- `AddressPostalCode`
  - `label?: ReactNode`: The label over the field; without it the built-in one for the postal code.
  - `note?: ReactNode`: Stands after the label, such as a badge.
  - `description?: ReactNode`: What to know before typing. What the code has found, or an error, takes its place.
  - `error?: string`: What is wrong with the code, shown below the field. Without it an unknown code is reported by itself.
