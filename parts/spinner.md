# spinner

Indeterminate loading indicator matching current text color and icon sizes, for buttons, badges, fields, or empty states.

Not for: known content layouts (`skeleton`), measurable progress (`progress`), or button actions (`feedback` includes one).

```sh
npx @fang2hou/mochi@latest add spinner
```

Files: `spinner.tsx`, `spinner.css`. Comes with: `icon`, `part`, `rest-unseen`, `spinner-film`.

## Components

- `Spinner`: plus the props of `<span>`
  - `size?: IconSize`: The size, in pixels.
  - `label?: string`: The accessible name describing what is loading. Use it only when no adjacent visible text explains it.

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import { Spinner } from "./spinner";

<Spinner size={20} label="Loading" />;
```
