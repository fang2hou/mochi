# address-places

Renders the inline row of chosen places and street number inside `Address`, or places alone when `number={false}`.

```sh
npx @fang2hou/mochi@latest add address-places
```

Files: `address-places.tsx`, `address-places.css`. Comes with: `address`, `address-filled`, `address-panel`, `address-path`, `address-root`, `address-texts`, `announcement`, `beside`, `field`, `field-box`, `icon`, `is-composing`, `locale`, `popover`, `presence`, `press`, `shimmer-text`, `spinner`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `AddressPlaces`
  - `label?: ReactNode`: The label over the line; without it the built-in one for the address.
  - `description?: ReactNode`: What to know before typing. An error takes its place.
  - `error?: string`: What is wrong with the address, shown below the line.
  - `number?: boolean`: Asks for the number behind the places. Turn it off where the places alone are needed.
  - `numberPlaceholder?: string`: An example for the number, shown while it is empty.
