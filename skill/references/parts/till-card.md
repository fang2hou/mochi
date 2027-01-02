# till-card

The shared behavior of `member-card` and `gift-card`: a slip with the code comes out from under the card, and the screen stays awake. `CardWallet` holds several and draws one out; with an `action` they stand in a pocket, without one the last lies there whole.

```sh
npx @fang2hou/mochi@latest add till-card
```

Files: `till-card.tsx`, `till-card.css`. Comes with: `card-face`, `feedback`, `icon`, `member-number`, `part`, `press`, `scan-code`, `ui-text`, `use-wake-lock`. npm: `lucide-react@^1.91.0`.

## Components

- `TillCard`: plus the props of `<div>`, `CardLook`
  - `value?: string`: Names the card in a `CardWallet`.
  - `open?: boolean`: Draws the slip with the code out from under the card, and back.
  - `defaultOpen?: boolean`: Shows the slip with the code at the beginning.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when the slip is drawn out or goes back.
  - `codeNote?: ReactNode`: A line below the number, such as a PIN or when the code changes.
  - `copyLabel?: string`: Your own words for the button that copies the number.
  - `copiedLabel?: string`: Your own words for the state once the number is copied.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `number: string`: The number of the card, below its code, with a button that copies it.
  - `code?: string`: What the code says, where that is not the number itself.
  - `format?: ScanCodeFormat`: `bar` is Code 128, which tills read, for Latin letters and digits. `qr` holds any text.
  - `groups?: readonly number[]`: How many digits of the number stand together, such as `[4, 4, 4]`.
- `CardWallet`: plus the props of `<div>`
  - `value?: string | undefined`: The `value` of the card that is drawn out, or `undefined` for none.
  - `defaultValue?: string`: The `value` of the card that is drawn out at the beginning.
  - `onValueChange?: (value: string | undefined) => void`: Called with the card that is drawn out, or with `undefined` when it goes back.
  - `action?: ReactNode`: On the front of the pocket, such as a button that links one more card. Without it there is no pocket.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `children: ReactNode`: The `MemberCard`, `GiftCard` or `TillCard` elements, each as a direct child and with a `value`.

## Types

- `ScanCodeFormat`: `"bar" | "qr"`
