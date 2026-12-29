# order-code

The row of a promo or gift code in `order-savings`: the field of `redeem-code` until a code holds, then the code with what it takes off and a button to take it back.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz order-code
```

Files: `order-code.tsx`, `order-code.css`. Comes with: `icon`, `order-savings`, `part`, `payment-icons`, `redeem-code`, `text-morph`.

## Components

- `OrderCode`: `name: string`, `mark?: ReactNode`, `off: number`, `left: number`, `leftLabel?: string`, `onRemove: () => void`, `className?: string`, `value: string`, `onValueChange: (value: string) => void`, `state: RedeemState`, `onRedeem: (code: string) => void`, `rule?: RedeemCodeRule`, `message?: string`, `blockedUntil?: number`, `placeholder?: string`, `disabled?: boolean`, `texts?: Readonly<Partial<Record<RedeemText, string>>>`; plus the props of `<div>`
  - `name`: What stands in the row until a code is in use, whose place it then takes.
  - `value`: As it stands in the field. It stays there whatever comes of it.
  - `onRedeem`: With the code as it was meant: without gaps, in capitals.
  - `message`: Says more than the usual sentence, such as from which sum the code holds.
  - `blockedUntil`: Until when nobody can try, in milliseconds, for `blocked`.
