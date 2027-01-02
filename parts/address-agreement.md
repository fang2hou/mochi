# address-agreement

Decides whether the postal code and the places of `address-field` belong together, and which one follows the other.

```sh
npx @fang2hou/mochi@latest add address-agreement
```

Files: `address-agreement.ts`. Comes with: `address`.

Also exports: `codeAfter( path: AddressPath, code: string, isFilledIn: boolean, hits: readonly AddressHit[] = [], ): CodeAnswer`, `placesAfter( hits: readonly AddressHit[], path: AddressPath, code: string, isFilledIn: boolean, ): PlacesAnswer`.
