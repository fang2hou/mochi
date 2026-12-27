# address-files

Builds an address `source` for `country` from per-prefecture data files loaded on demand through `load`.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-files
```

Files: `address-files.ts`. Comes with: `address`.

Also exports: `addressFiles( country: AddressCountry, load: (name: string) => Promise<unknown>, ): AddressSource`.
