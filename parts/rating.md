# rating

Stars from 1 to 5: an average to read, rounded to halves and exact beside `count`, or with `onValueChange` stars to give.

Not for: a thumb up or down on an answer (`message`), or a rough amount (`slider`).

```sh
npx @fang2hou/mochi@latest add rating
```

Files: `rating.tsx`, `rating.css`. Comes with: `locale`, `part`, `press`, `radio-group`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Rating`: plus the props of `<div>`
  - `value?: number | null`: The star rating from 1 to 5, supporting decimals for averages, or `null` when unrated.
  - `defaultValue?: number`: The initial star rating, when uncontrolled.
  - `count?: number`: The number of ratings submitted. When provided, displays the numeric average beside the stars.
  - `onValueChange?: (value: number) => void`: Called with the selected star rating. Makes the stars interactive when provided, or when `name` is set.
  - `size?: "small" | "regular" | "large"`: Use `small` in a compact row, `regular` for display, or `large` for user input.
  - `label?: string`: The accessible name of the item being rated.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `starsText?: (value: string) => string`: Formats the star rating for screen readers, such as “4.5 out of 5”.
  - `countText?: (count: string) => string`: Formats the rating count, such as “128 reviews”.

## Sample

```tsx
<Rating value={4.3} count={128} />
<Rating label="How do you like it?" value={stars} onValueChange={setStars} />
```
