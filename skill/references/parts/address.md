# address

Types for an address, `AddressSource`, and `AddressCountry`, plus `formatAddress` for writing an address on one line.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address
```

Files: `address.ts`. Comes with: `locale`.

Also exports: `emptyAddress`, `plain`, `postalCodeIn( { postalDigits, postalMark }: AddressCountry, text: string, ): FoundCode | undefined`, `isCodeBegun`, `matchOf( country: AddressCountry, place: AddressPlace, typed: string, said: string, ): number | undefined`, `typedForm`, `matching( country: AddressCountry, places: readonly AddressPlace[], text: string, ): readonly AddressPlace[]`, `arranged( country: AddressCountry, places: readonly AddressPlace[], ): readonly AddressGroup[]`, `samePlace`, `keyOf`, `commonPath(paths: readonly AddressPath[]): AddressPath`, `readPath( country: AddressCountry, text: string, childrenOf: (path: AddressPath) => Promise<readonly AddressPlace[]>, from: AddressPath = [], ): Promise<ReadAddress>`, `linesOf( { street }: AddressCountry, rest: string, ): Pick<AddressValue, "street" | "building">`, `formatAddress( { postalMark }: AddressCountry, { postalCode, path, street, building }: AddressValue, ): string`.
