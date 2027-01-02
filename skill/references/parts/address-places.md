# address-places

Renders the inline row of chosen places and street number inside `Address`, or places alone when `number={false}`.

```sh
npx @fang2hou/mochi@latest add address-places
```

Files: `address-places.tsx`, `address-places.css`. Comes with: `address`, `address-filled`, `address-panel`, `address-path`, `address-root`, `address-texts`, `announcement`, `beside`, `field`, `field-box`, `icon`, `is-composing`, `locale`, `popover`, `presence`, `press`, `shimmer-text`, `spinner`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `AddressPlaces`
  - `label?: ReactNode`: The label above the row. Defaults to the built-in address label.
  - `description?: ReactNode`: Helper text shown before input. Replaced by any validation error.
  - `error?: string`: Validation error message for the address, shown below the row.
  - `number?: boolean`: Includes the street number input after the places. Set to `false` when only administrative places are needed.
  - `numberPlaceholder?: string`: Example text shown when the street number input is empty.
