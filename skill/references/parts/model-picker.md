# model-picker

Subtle side-by-side menus for model selection and reasoning effort in a `composer` toolbar.

Not for: a form dropdown (`select`).

```sh
npx @fang2hou/mochi@latest add model-picker
```

Files: `model-picker.tsx`, `model-picker.css`. Comes with: `icon`, `menu`, `part`, `press`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ModelPicker`: plus the props of `<div>`
  - `models: readonly PickerOption<Model>[]`: Available models, each with a `value` and display name.
  - `model: Model`: The selected model.
  - `onModelChange: (model: Model) => void`: Called with the newly selected model.
  - `efforts?: readonly PickerOption<Effort>[]`: Reasoning effort options; omit to offer model selection alone.
  - `effort?: Effort`: The selected reasoning effort.
  - `onEffortChange?: (effort: Effort) => void`: Called with the newly selected reasoning effort.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `modelLabel?: string`: Overrides the default text for the accessible name of the model menu.
  - `effortLabel?: string`: Overrides the default text for the accessible name of the effort menu.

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
