# address-places

Renders the inline row of chosen places and street number inside `Address`, or places alone when `number={false}`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address-places
```

Files: `address-places.tsx`, `address-places.css`. Comes with: `address`, `address-filled`, `address-panel`, `address-path`, `address-root`, `address-texts`, `anchored-popover`, `announcement`, `beside`, `field`, `field-box`, `icon`, `is-composing`, `locale`, `presence`, `press`, `shimmer-text`, `spinner`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `AddressPlaces`: `label?: ReactNode`, `description?: ReactNode`, `error?: string`, `number?: boolean`, `numberPlaceholder?: string`
  - `number`: Off where the places alone are asked for.
