# address-path

Renders the chosen place pieces inside `address-places` as pressable items in a row.

```sh
npx @fang2hou/mochi@latest add address-path
```

Files: `address-path.tsx`, `address-path.css`. Comes with: `address`, `address-movement`, `locale`, `part`, `press`, `ui-text`, `use-address`.

## Components

- `AddressPath`
  - `path: Path`: The places known so far, from the largest to the smallest.
  - `language: string`: The language the names are written in, as a tag such as `ja`.
  - `current?: number`: How many places stand before the level that is open; those after it are given up by the next choice.
  - `arrival?: AddressArrival`: The pieces that have just been added and where the last one was pressed, so that its name moves from there.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `isStop?: boolean`: Lets the Tab key reach the last piece, for when nothing else of the names can be reached.
  - `onPiece: (index: number) => void`: Called with the index of the piece that was pressed, to go back to its level.
  - `onLeave: () => void`: Called when the keyboard leaves the pieces, to put the caret back into the field.

## Types

- `AddressArrival`: `{ from: number; pressed?: DOMRect }`
