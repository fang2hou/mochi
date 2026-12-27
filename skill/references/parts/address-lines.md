# address-lines

Renders the street and building fields of `address-field` and handles browser autofill.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-lines
```

Files: `address-lines.tsx`, `address-lines.css`. Comes with: `address`, `collapsible`, `field`, `field-box`, `input`, `locale`, `ui-text`.

## Components

- `AddressLines`: `labels: AddressCountry["lineLabels"]`, `open: boolean`, `value: Pick<AddressValue, "street" | "building">`, `onChange: ( value: Partial<Pick<AddressValue, "street" | "building">>, ) => void`, `size: FieldSize`, `disabled: boolean`, `autoComplete: string`, `streetRef: Ref<HTMLInputElement>`, `streetLabel?: string`, `streetPlaceholder?: string`, `buildingLabel?: string`, `buildingPlaceholder?: string`
- `FilledIn`: `autoComplete: string`, `withLines: boolean`, `onFill: (written: string) => void`
  - `withLines`: The lines are fields of their own once they are seen.

Also exports: `tokenOf`.

## Types

- `AddressCountry`: `{ language: string; lineLabels: ByLanguage<{ readonly street: string; readonly building: string; }>; postalDigits: number; writePostalCode: (digits: string) => string; postalMark: string; spell: (text: string) => string; findsInside: boolean; spellingsOf: (reading: string) => readonly string[]; headingOf: (reading: string) => string; ending: RegExp; street: RegExp; fillers?: readonly string[] }`
- `AddressValue`: `{ postalCode: string; path: AddressPath; street: string; building: string }`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
