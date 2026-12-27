# use-address

Manages address state across levels, postal lookup and place search, stale or failed requests, and mismatches between postal code and places.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/use-address
```

Files: `use-address.ts`. Comes with: `address`, `address-agreement`.

Also exports: `useAddress({ country, source, value, defaultValue = emptyAddress, onValueChange, }: AddressOptions)`.
