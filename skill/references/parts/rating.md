# rating

Stars from 1 to 5: an average to read, rounded to halves and exact beside `count`, or with `onValueChange` stars to give.

Not for: a thumb up or down on an answer (`message`), or a rough amount (`slider`).

```sh
npx @fang2hou/mochi@latest add rating
```

Files: `rating.tsx`, `rating.css`. Comes with: `locale`, `part`, `press`, `radio-group`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Rating`: plus the props of `<div>`
  - `value?: number | null`: The stars from 1 to 5, with fractions for an average, or `null` while nobody has given any.
  - `defaultValue?: number`: The stars it begins with.
  - `count?: number`: How many people have given stars. With it the average stands beside them in figures.
  - `onValueChange?: (value: number) => void`: Called with the stars that were given. With it, or with a `name`, the stars can be pressed.
  - `size?: "small" | "regular" | "large"`: `small` for a row, `regular` for reading, `large` for giving stars.
  - `label?: string`: What is rated, for a screen reader.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `starsText?: (value: string) => string`: Writes the stars for a screen reader, such as “4.5 out of 5”.
  - `countText?: (count: string) => string`: Writes how many people have given stars, such as “128 reviews”.

## Sample

```tsx
<Rating value={4.3} count={128} />
<Rating label="How do you like it?" value={stars} onValueChange={setStars} />
```
