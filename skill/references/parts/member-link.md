# member-link

Links a member card to an account by its number: groups and checks the digits while typing, and says in place whether it was found, is linked elsewhere, is unknown, or can’t be checked right now. Your app looks the number up and opens the camera.

Not for: a payment card number (`payment-card-fields`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz member-link
```

Files: `member-link.tsx`, `member-link.css`. Comes with: `button`, `collapsible`, `digits-input`, `feedback`, `field`, `field-box`, `icon`, `member-number`, `no-login`, `part`, `payment-icons`, `payment-number`, `spinner`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MemberLink`: `name: string`, `mark?: ReactNode`, `value: string`, `onValueChange: (value: string) => void`, `rule: MemberNumberRule`, `state: MemberLinkState`, `onCheck: (number: string) => void`, `onScan?: () => void`, `size?: FieldSize`, `disabled?: boolean`, `children?: ReactNode`, `texts?: Readonly<Partial<Record<LinkText, string>>>`; plus the props of `<div>`
  - `name`: The name of the programme, and its sign.
  - `value`: Digits alone.
  - `onCheck`: Called once the number is complete, and when somebody asks again.
  - `onScan`: Opens the camera of your app; without it there is no button.
  - `children`: What was found, such as the `MemberCard` and the button that links it. It opens below the number.

## Types

- `MemberNumberRule`: `{ digits: number | readonly number[]; groups?: readonly number[]; check?: "luhn" | "ean" }`
- `MemberLinkState`: `"idle" | "checking" | "found" | "taken" | "missing" | "down"`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `LinkText`: `keyof (typeof linkTexts)["en"]`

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
