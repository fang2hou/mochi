# redeem-code

One field for a promo or gift code: reads it however it was pasted, shows what it gives or why it fails in the same place, and never clears what was typed.

Not for: a one-time code (`code-input`).

```sh
npx @fang2hou/mochi@latest add redeem-code
```

Files: `redeem-code.tsx`, `redeem-code.css`. Comes with: `button`, `content-transition`, `feedback`, `field`, `icon`, `input`, `no-login`, `part`, `payment-icons`, `redeem-text`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `RemoveCode`: plus the props of `IconButton`
  - `label?: string | undefined`: Overrides the default label of the remove-code button.
- `RedeemCode`: plus the props of `<div>`
  - `value: string`: The controlled code string in the input, kept visible regardless of validation outcome.
  - `onValueChange: (value: string) => void`: Called with the next value whenever the selection changes.
  - `state: RedeemState`: Redemption status: `idle`, `checking`, `done`, or a rejection reason (`used`, `expired`, `unfit`, `missing`, `blocked`).
  - `onRedeem: (code: string) => void`: Called with the normalized code (trimmed of spaces and uppercased) when submitted.
  - `onRemove?: () => void`: Called when an applied code is removed. Omit it to hide the button.
  - `rule?: RedeemCodeRule`: Allowed character set and grouping pattern used to auto-correct minor typing slips.
  - `gain?: ReactNode`: The benefit unlocked by the code once its state is `done`.
  - `message?: string`: Supplemental detail added to the status message, such as a minimum order amount.
  - `blockedUntil?: number`: Timestamp until retries are unlocked in the `blocked` state, in milliseconds since the Unix epoch.
  - `placeholder?: string`: Example code shown as placeholder text when the field is empty.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `showLabel?: boolean`: Shows the visible label. Set it to `false` when an adjacent heading already names it; screen readers still announce it.
  - `texts?: Readonly<Partial<Record<"label" | "apply" | "remove" | "used" | "expired" | "unfit" | "missing" | "blocked", string>>>`: Overrides the default text for any built-in strings, keyed by name.

## Types

- `RedeemState`: `"idle" | "checking" | "done" | "used" | "expired" | "unfit" | "missing" | "blocked"`
- `RedeemCodeRule`: `{ alphabet?: string; groups?: readonly number[] }`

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
