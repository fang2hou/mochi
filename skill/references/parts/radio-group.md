# radio-group

One of 2 to 5 options that need a sentence each.

Not for: single-word options (`segmented-control`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/radio-group
```

Files: `radio-group.tsx`, `radio-group.css`. Comes with: `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `RadioGroup`: `className?: string`; plus the props of Base UI `RadioGroup`
- `Radio`: `label?: string`, `className?: string`; plus the props of Base UI `Radio.Root`
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel`.

## Sample

```tsx
import { FormControlLabel } from "./form-control-label";
import { Radio, RadioGroup } from "./radio-group";

<RadioGroup defaultValue="all" aria-label="Notifications">
  <FormControlLabel control={<Radio value="all" />}>
    All updates
  </FormControlLabel>
  <FormControlLabel control={<Radio value="mention" />}>
    Mentions and replies
  </FormControlLabel>
  <FormControlLabel control={<Radio value="none" />}>None</FormControlLabel>
</RadioGroup>;
```
