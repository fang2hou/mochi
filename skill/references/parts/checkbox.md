# checkbox

Opt-in agreement or multi-select list items submitted with a form.

Not for: settings that apply immediately (`switch`).

```sh
npx @fang2hou/mochi@latest add checkbox
```

Files: `checkbox.tsx`, `checkbox.css`. Comes with: `part`, `press`, `success-glow`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Checkbox`: plus the props of Base UI [`Checkbox.Root`](https://base-ui.com/react/components/checkbox#root)
  - `label?: string`: Accessible label used when not wrapped in a `FormControlLabel` or `Field` with visible text.
  - `className?: string`: Adds CSS classes to the root element.
  - `checked?: boolean`, from Base UI: Whether the checkbox is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Checkbox.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CheckboxGroup`: plus the props of Base UI [`CheckboxGroup`](https://base-ui.com/react/components/checkbox-group#api-reference)
  - `required?: boolean`: Requires at least one checked box before form submission.
  - `className?: string`: Adds CSS classes to the root element.
  - `value?: string[]`, from Base UI: Names of the checkboxes in the group that should be ticked.
  - `defaultValue?: string[]`, from Base UI: Names of the checkboxes in the group that should be initially ticked.
  - `onValueChange?: (value: string[], eventDetails: CheckboxGroup.ChangeEventDetails) => void`, from Base UI: Event handler called when a checkbox in the group is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.

## Sample

```tsx
import { Checkbox } from "./checkbox";

<Checkbox label="Select" />;
```
