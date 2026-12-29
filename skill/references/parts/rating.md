# rating

Stars from 1 to 5: an average to read, rounded to halves and exact beside `count`, or with `onValueChange` stars to give.

Not for: a thumb up or down on an answer (`message`), or a rough amount (`slider`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz rating
```

Files: `rating.tsx`, `rating.css`. Comes with: `locale`, `part`, `press`, `radio-group`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Rating`: `value?: number | null`, `defaultValue?: number`, `count?: number`, `onValueChange?: (value: number) => void`, `size?: "small" | "regular" | "large"`, `label?: string`, `name?: string`, `required?: boolean`, `disabled?: boolean`, `starsText?: (value: string) => string`, `countText?: (count: string) => string`; plus the props of `<div>`
  - `value`: From 1 to 5, and between them for an average. `null` while nobody has given any.
  - `count`: How many have given stars. With it the average stands in figures too.
  - `onValueChange`: With it, or with a `name`, the stars are there to be given.
  - `label`: What is rated, for a screen reader.
  - `name`: The name in a form.

## Sample

```tsx
<Rating value={4.3} count={128} />
<Rating label="How do you like it?" value={stars} onValueChange={setStars} />
```
