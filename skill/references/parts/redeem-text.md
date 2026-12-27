# redeem-text

Reads a code however it was typed: spaces, hyphens, lowercase, full-width characters, and look-alikes.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/redeem-text
```

Files: `redeem-text.ts`.

Also exports: `readRedeemCode( text: string, { alphabet }: RedeemCodeRule = {}, ): string`, `writeRedeemCode( code: string, { groups }: RedeemCodeRule = {}, ): string`, `tidyRedeemCode(text: string, rule: RedeemCodeRule = {})`.
