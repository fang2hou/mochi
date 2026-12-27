# till-card

The shared behavior of `member-card` and `gift-card`: a slip with the code comes out from under the card, and the screen stays awake. `CardWallet` holds several and draws one out; with an `action` they stand in a pocket, without one the last lies there whole.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/till-card
```

Files: `till-card.tsx`, `till-card.css`. Comes with: `card-face`, `feedback`, `icon`, `member-number`, `part`, `press`, `scan-code`, `ui-text`, `use-wake-lock`. npm: `lucide-react@^1.91.0`.

## Components

- `TillCard`: `value?: string`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `codeNote?: ReactNode`, `copyLabel?: string`, `copiedLabel?: string`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `number: string`, `code?: string`, `format?: ScanCodeFormat`, `groups?: readonly number[]`; plus the props of `<div>`
  - `value`: Names it in a `CardWallet`.
  - `codeNote`: A line below the number, such as a PIN or when the code changes.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `code`: What the code says where that is not the number itself.
  - `groups`: How the digits below it stand together.
- `CardWallet`: `value?: string | undefined`, `defaultValue?: string`, `onValueChange?: (value: string | undefined) => void`, `action?: ReactNode`, `label?: string`, `children: ReactNode`; plus the props of `<div>`
  - `value`: The card that has been drawn out.
  - `action`: On the front of the pocket, such as a button that links one more card. Without it there is no pocket, and the last card lies there whole.
  - `children`: `MemberCard`, `GiftCard` or `TillCard` elements, each directly and with a `value`. Of a card behind others only what has `data-head` is seen.

## Types

- `ScanCodeFormat`: `"bar" | "qr"`
