# address-files

Builds an address `source` for `country` from per-prefecture data files loaded on demand through `load`.

```sh
npx @fang2hou/mochi@latest add address-files
```

Files: `address-files.ts`. Comes with: `address`.

Also exports: `addressFiles( country: AddressCountry, load: (name: string) => Promise<unknown>, ): AddressSource`.
