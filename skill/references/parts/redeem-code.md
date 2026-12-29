# redeem-code

One field for a promo or gift code: reads it however it was pasted, shows what it gives or why it fails in the same place, and never clears what was typed.

Not for: a one-time code (`code-input`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz redeem-code
```

Files: `redeem-code.tsx`, `redeem-code.css`. Comes with: `button`, `content-transition`, `feedback`, `field`, `icon`, `input`, `no-login`, `part`, `payment-icons`, `redeem-text`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `RemoveCode`: `label?: string | undefined`; plus the props of Base UI `IconButton`
- `RedeemCode`: `value: string`, `onValueChange: (value: string) => void`, `state: RedeemState`, `onRedeem: (code: string) => void`, `onRemove?: () => void`, `rule?: RedeemCodeRule`, `gain?: ReactNode`, `message?: string`, `blockedUntil?: number`, `placeholder?: string`, `disabled?: boolean`, `showLabel?: boolean`, `texts?: Readonly<Partial<Record<RedeemText, string>>>`; plus the props of `<div>`
  - `value`: As it stands in the field. It stays there whatever comes of it.
  - `onRedeem`: With the code as it was meant: without gaps, in capitals.
  - `gain`: What one gets, once it is `done`.
  - `message`: Says more than the usual sentence, such as from which sum the code holds.
  - `blockedUntil`: Until when nobody can try, in milliseconds, for `blocked`.
  - `showLabel`: Off where a heading beside it says the same; it is still read out.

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
