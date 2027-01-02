# redeem-code

One field for a promo or gift code: reads it however it was pasted, shows what it gives or why it fails in the same place, and never clears what was typed.

Not for: a one-time code (`code-input`).

```sh
npx @fang2hou/mochi@latest add redeem-code
```

Files: `redeem-code.tsx`, `redeem-code.css`. Comes with: `button`, `content-transition`, `feedback`, `field`, `icon`, `input`, `no-login`, `part`, `payment-icons`, `redeem-text`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `RemoveCode`: plus the props of `IconButton`
  - `label?: string | undefined`: Your own words for the button that takes the code back.
- `RedeemCode`: plus the props of `<div>`
  - `value: string`: The code as it stands in the field. It stays there whatever comes of it.
  - `onValueChange: (value: string) => void`: Called with the new value whenever it changes.
  - `state: RedeemState`: What came of the code: `checking`, `done`, or why it does not hold, such as `used`, `expired`, `missing` or `blocked`.
  - `onRedeem: (code: string) => void`: Called with the code as it was meant: without gaps and in capitals.
  - `onRemove?: () => void`: Called when a code in use is taken back. Without it there is no button.
  - `rule?: RedeemCodeRule`: Which characters a code may have and how they stand together, so that slips of the hand are put right.
  - `gain?: ReactNode`: What one gets for the code, once it is `done`.
  - `message?: string`: Says more than the built-in sentence, such as from which sum the code holds.
  - `blockedUntil?: number`: Until when nobody can try again, in milliseconds since 1970, for the state `blocked`.
  - `placeholder?: string`: An example of a code in the empty field.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `showLabel?: boolean`: Shows the label. Turn it off where a heading beside it says the same; it is still read out.
  - `texts?: Readonly<Partial<Record<RedeemText, string>>>`: Your own words for any of the built-in texts, by their key.

## Types

- `RedeemState`: `"idle" | "checking" | "done" | "used" | "expired" | "unfit" | "missing" | "blocked"`
- `RedeemCodeRule`: `{ alphabet?: string; groups?: readonly number[] }`
- `RedeemText`: `keyof (typeof redeemTexts)["en"]`

## Sample

```tsx
import { RedeemCode } from "./redeem-code";

<RedeemCode
  value={code}
  onValueChange={(next) => {
    setCode(next);
    if (state !== "checking") setState("idle");
  }}
  state={state}
  onRedeem={redeem}
  onRemove={() => setState("idle")}
  rule={{
    alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
    groups: [4, 4, 4],
  }}
  gain="$8 off"
  placeholder="XXXX-XXXX-XXXX"
  style={{ width: 400 }}
/>;
```
