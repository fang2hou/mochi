# address

Types for an address, `AddressSource`, and `AddressCountry`, plus `addressLines` and `formatAddress` for writing an address as on an envelope or on one line.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address
```

Files: `address.ts`. Comes with: `locale`.

Also exports: `emptyAddress`, `codesOf`, `plain`, `postalCodeIn( { postalDigits, postalMark }: AddressCountry, text: string, ): FoundCode | undefined`, `isCodeBegun`, `matchOf( country: AddressCountry, place: AddressPlace, typed: string, said: string, ): number | undefined`, `typedForm`, `matching( country: AddressCountry, places: readonly AddressPlace[], text: string, ): readonly AddressPlace[]`, `bestMatches( country: AddressCountry, paths: readonly AddressPath[], text: string, ): readonly AddressPath[]`, `arranged( country: AddressCountry, places: readonly AddressPlace[], ): readonly AddressGroup[]`, `samePlace`, `keyOf`, `commonPath(paths: readonly AddressPath[]): AddressPath`, `readPath( country: AddressCountry, text: string, childrenOf: (path: AddressPath) => Promise<readonly AddressPlace[]>, from: AddressPath = [], ): Promise<ReadAddress>`, `linesOf( { street }: AddressCountry, rest: string, ): Pick<AddressValue, "street" | "building">`, `withoutPlaces(path: AddressPath, street: string): string`, `withNumber( places: readonly AddressPlace[], text: string, ): { readonly place?: AddressPlace; readonly number: string }`, `addressLines( { postalMark }: AddressCountry, { postalCode, path, street, building }: AddressValue, ): readonly string[]`, `formatAddress`.
