# member-link

Links a member card to an account by its number: groups and checks the digits while typing, and says in place whether it was found, is linked elsewhere, is unknown, or can’t be checked right now. Your app looks the number up and opens the camera.

Not for: a payment card number (`payment-card-fields`).

```sh
npx @fang2hou/mochi@latest add member-link
```

Files: `member-link.tsx`, `member-link.css`. Comes with: `button`, `collapsible`, `digits-input`, `feedback`, `field`, `field-box`, `icon`, `member-number`, `no-login`, `part`, `payment-icons`, `payment-number`, `spinner`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MemberLink`: plus the props of `<div>`
  - `name: string`: The name of the programme.
  - `mark?: ReactNode`: The sign of the programme. Without it an icon of a member card stands there.
  - `value: string`: The number that was typed, digits alone.
  - `onValueChange: (value: string) => void`: Called with the new value whenever it changes.
  - `rule: MemberNumberRule`: How many digits the number has, how they stand together and how the last one is worked out.
  - `state: MemberLinkState`: What came of the check: `found`, already `taken`, `missing`, or `down` when nobody could be asked.
  - `onCheck: (number: string) => void`: Called with the number once it is complete, and when somebody asks again.
  - `onScan?: () => void`: Called to open the camera of your app. Without it there is no button to scan.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `children?: ReactNode`: What was found, such as the `MemberCard` with the button that links it. It opens below the number.
  - `texts?: Readonly<Partial<Record<LinkText, string>>>`: Your own words for any of the built-in texts, by their key.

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
