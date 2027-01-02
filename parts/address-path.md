# address-path

Renders the chosen place pieces inside `address-places` as pressable items in a row.

```sh
npx @fang2hou/mochi@latest add address-path
```

Files: `address-path.tsx`, `address-path.css`. Comes with: `address`, `address-movement`, `locale`, `part`, `press`, `ui-text`, `use-address`.

## Components

- `AddressPath`
  - `path: Path`: The selected administrative places in order from largest to smallest.
  - `language: string`: The BCP 47 language tag for place names, such as `ja`.
  - `current?: number`: The number of selected places preceding the active level; any deeper selections are replaced on the next choice.
  - `arrival?: AddressArrival`: Newly added path segments and the screen position of the last pressed option for entrance animation.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `isStop?: boolean`: Makes the last segment reachable via Tab when no further place options are focusable.
  - `onPiece: (index: number) => void`: Called with the index of a pressed segment to return to that administrative level.
  - `onLeave: () => void`: Called when keyboard navigation exits the segments so focus can return to the text input.

## Types

- `AddressArrival`: `{ from: number; pressed?: DOMRect }`
