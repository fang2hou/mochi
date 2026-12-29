# radio-group

One of 2 to 5 options that need a sentence each. `RadioTile` is for short choices all in view, such as sizes, colors (`swatch`), and times: `note` adds a line, `gone` keeps a sold-out one in place.

Not for: single-word options (`segmented-control`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz radio-group
```

Files: `radio-group.tsx`, `radio-group.css`. Comes with: `icon`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `RadioGroup`: `className?: string`; plus the props of Base UI `RadioGroup`
- `Radio`: `label?: string`, `className?: string`; plus the props of Base UI `Radio.Root`
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel`.
- `RadioTile`: `children: ReactNode`, `swatch?: string`, `note?: ReactNode`, `gone?: boolean | string`, `goneText?: string`, `className?: string`; plus the props of Base UI `Radio.Root`
  - `children`: Its name, in a word or two: a size, a colour, a time.
  - `swatch`: What it looks like, as a CSS background: a colour, a gradient or a picture. The name beside it says it in words.
  - `gone`: It cannot be had any more. A text says so in place of the note: "Back in May".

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
