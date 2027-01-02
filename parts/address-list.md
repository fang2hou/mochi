# address-list

Builds an `AddressSource` via `addressList(country, load)` from app-loaded places, providing search and postal code lookup.

```sh
npx @fang2hou/mochi@latest add address-list
```

Files: `address-list.ts`. Comes with: `address`.

Also exports: `addressList( country: AddressCountry, load: () => Promise<readonly AddressEntry[]>, { hasPostalCodes = true }: ListOptions = {}, ): AddressSource`.
