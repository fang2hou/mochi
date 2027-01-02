# member-link

Links a member card to an account by its number: groups and checks the digits while typing, and says in place whether it was found, is linked elsewhere, is unknown, or can’t be checked right now. Your app looks the number up and opens the camera.

Not for: a payment card number (`payment-card-fields`).

```sh
npx @fang2hou/mochi@latest add member-link
```

Files: `member-link.tsx`, `member-link.css`. Comes with: `button`, `collapsible`, `digits-input`, `feedback`, `field`, `field-box`, `icon`, `member-number`, `no-login`, `part`, `payment-icons`, `payment-number`, `spinner`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MemberLink`: plus the props of `<div>`
  - `name: string`: The loyalty program name.
  - `mark?: ReactNode`: The program logo or mark. Defaults to a generic member card icon.
  - `value: string`: The controlled raw digits of the entered member number.
  - `onValueChange: (value: string) => void`: Called with the next value whenever the selection changes.
  - `rule: MemberNumberRule`: Validation and formatting rule specifying digit length, grouping, and check-digit calculation.
  - `state: MemberLinkState`: Lookup status: `idle`, `checking`, `found`, already `taken`, `missing`, or `down` if the service is unreachable.
  - `onCheck: (number: string) => void`: Called with the complete member number automatically and on manual retry.
  - `onScan?: () => void`: Called to open the app's camera scanner. Omit it to hide the button.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `children?: ReactNode`: Matched account preview revealed below the input, such as a `MemberCard` and link button.
  - `texts?: Readonly<Partial<Record<"number" | "scan" | "hint" | "checking" | "found" | "wrong" | "taken" | "missing" | "down" | "retry", string>>>`: Overrides the default text for any built-in strings, keyed by name.

## Types

- `MemberNumberRule`: `{ digits: number | readonly number[]; groups?: readonly number[]; check?: "luhn" | "ean" }`
- `MemberLinkState`: `"idle" | "checking" | "found" | "taken" | "missing" | "down"`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { MemberLink } from "./member-link";

<MemberLink
  state="taken"
  name="Mabry's Points"
  value="441820365517"
  rule={{ digits: 12 }}
  onValueChange={nothing}
  onCheck={nothing}
  style={{ minHeight: 198 }}
/>;
```
