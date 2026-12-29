# spinner

Indeterminate loading indicator matching current text color and icon sizes, for buttons, badges, fields, or empty states.

Not for: known content layouts (`skeleton`), measurable progress (`progress`), or button actions (`feedback` includes one).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz spinner
```

Files: `spinner.tsx`, `spinner.css`. Comes with: `icon`, `part`, `rest-unseen`, `spinner-film`.

## Components

- `Spinner`: `size?: IconSize`, `label?: string`; plus the props of `<span>`
  - `label`: Only where no words beside it say what is being waited for.

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import { Spinner } from "./spinner";

<Spinner size={20} label="Loading" />;
```
