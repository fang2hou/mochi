# model-picker

Subtle side-by-side menus for model selection and reasoning effort in a `composer` toolbar.

Not for: a form dropdown (`select`).

```sh
npx @fang2hou/mochi@latest add model-picker
```

Files: `model-picker.tsx`, `model-picker.css`. Comes with: `icon`, `menu`, `part`, `press`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ModelPicker`: plus the props of `<div>`
  - `models: readonly PickerOption<Model>[]`: The models to choose from, each with its `value` and its name.
  - `model: Model`: The model that is chosen.
  - `onModelChange: (model: Model) => void`: Called with the model when another one is chosen.
  - `efforts?: readonly PickerOption<Effort>[]`: How long it may think, as options. Without them only the models are offered.
  - `effort?: Effort`: The effort that is chosen.
  - `onEffortChange?: (effort: Effort) => void`: Called with the effort when another one is chosen.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `modelLabel?: string`: Your own words for the menu with the models, for a screen reader.
  - `effortLabel?: string`: Your own words for the menu with the efforts, for a screen reader.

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
