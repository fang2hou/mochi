# address-path

Renders the chosen place pieces inside `address-field` as pressable items in a row.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-path
```

Files: `address-path.tsx`, `address-path.css`. Comes with: `address`, `address-movement`, `locale`, `part`, `press`, `ui-text`, `use-address`.

## Components

- `AddressPath`: `path: Path`, `postalCode: string`, `language: string`, `current?: number`, `arrival?: AddressArrival`, `disabled?: boolean`, `onPiece: (index: number) => void`, `onPostalCode: () => void`, `onLeave: () => void`
  - `current`: The piece whose level is open; those after it would be given up.
  - `onLeave`: The caret goes back into the field.

## Types

- `AddressArrival`: `{ from: number; pressed?: DOMRect }`
