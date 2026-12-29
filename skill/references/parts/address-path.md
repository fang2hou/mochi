# address-path

Renders the chosen place pieces inside `address-places` as pressable items in a row.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address-path
```

Files: `address-path.tsx`, `address-path.css`. Comes with: `address`, `address-movement`, `locale`, `part`, `press`, `ui-text`, `use-address`.

## Components

- `AddressPath`: `path: Path`, `language: string`, `current?: number`, `arrival?: AddressArrival`, `disabled?: boolean`, `isStop?: boolean`, `onPiece: (index: number) => void`, `onLeave: () => void`
  - `current`: The piece whose level is open; those after it would be given up.
  - `isStop`: The last piece can be reached with Tab, because nothing else of the names can.
  - `onLeave`: The caret goes back into the field.

## Types

- `AddressArrival`: `{ from: number; pressed?: DOMRect }`
