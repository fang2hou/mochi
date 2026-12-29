# model-picker

Subtle side-by-side menus for model selection and reasoning effort in a `composer` toolbar.

Not for: a form dropdown (`simple-select`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz model-picker
```

Files: `model-picker.tsx`, `model-picker.css`. Comes with: `icon`, `menu`, `part`, `press`, `stable-width-text`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ModelPicker`: `models: readonly PickerOption<Model>[]`, `model: Model`, `onModelChange: (model: Model) => void`, `efforts?: readonly PickerOption<Effort>[]`, `effort?: Effort`, `onEffortChange?: (effort: Effort) => void`, `disabled?: boolean`, `modelLabel?: string`, `effortLabel?: string`; plus the props of `<div>`
  - `efforts`: How long it thinks; without them only the models are offered.

## Types

- `PickerOption`: `{ value: Value; label: string; note?: string }`

## Sample

```tsx
import { ModelPicker } from "./model-picker";

<ModelPicker
  disabled
  models={[{ value: "standard", label: "Standard" }]}
  model="standard"
  onModelChange={() => undefined}
  efforts={[{ value: "medium", label: "Medium" }]}
  effort="medium"
/>;
```
