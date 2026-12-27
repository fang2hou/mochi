# address-list

Builds an `AddressSource` via `addressList(country, load)` from app-loaded places, providing search and postal code lookup.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-list
```

Files: `address-list.ts`. Comes with: `address`.

Also exports: `addressList( country: AddressCountry, load: () => Promise<readonly AddressEntry[]>, { hasPostalCodes = true }: ListOptions = {}, ): AddressSource`.
