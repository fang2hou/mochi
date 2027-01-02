# radio-group

Single selection from 2 to 5 visible options. Use `Radio` when each option needs a sentence, and `RadioTile` for compact choices—sizes, colors (`swatch`), times, amounts—or for two to three proposals: `note` adds a secondary line, `differences` shows how an option differs from the current selection, `reason` gives an agent's rationale, `recommended` marks a suggested option, `gone` keeps a sold-out option in place, and `other` marks the last tile as the way out of the list, such as another address.

Not for: single-word options (`segmented-control`).

```sh
npx @fang2hou/mochi@latest add radio-group
```

Files: `radio-group.tsx`, `radio-group.css`. Comes with: `agent-icons`, `badge`, `icon`, `part`, `press`, `ui-text`, `use-form-value`, `whole-numbers`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Radio Group](https://base-ui.com/react/components/radio-group).

## Components

- `RadioGroup`: plus the props of Base UI [`RadioGroup`](https://base-ui.com/react/components/radio-group#api-reference)
  - `className?: string`: Adds CSS classes to the root element.
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio button that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: RadioGroup.ChangeEventDetails) => void`, from Base UI: Callback fired when the value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `Radio`: plus the props of Base UI [`Radio.Root`](https://base-ui.com/react/components/radio-group#root)
  - `label?: string`: The accessible name when no visible label is provided via `FormControlLabel`.
  - `className?: string`: Adds CSS classes to the root element.
  - `value: Value`, from Base UI: The unique identifying value of the radio in a group.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `RadioTile`: plus the props of Base UI [`Radio.Root`](https://base-ui.com/react/components/radio-group#root)
  - `children: ReactNode`: The short option name, in a word or two, such as a size, color, or time.
  - `swatch?: string`: A visual preview as a CSS background value: a color, gradient, or image.
  - `note?: ReactNode`: Secondary text shown below the name, such as a price.
  - `differences?: readonly ReactNode[]`: Differences compared to the selected option, such as “+30 min”, recalculated on each selection. Wrap each item in a `TextMorph`.
  - `reason?: ReactNode`: A brief explanation of why an agent recommends this option.
  - `recommended?: boolean | string`: Marks the recommended option, for at most one item per group. Pass a string to replace the default badge text, such as “Best price”.
  - `gone?: boolean | string`: Marks the option as unavailable. Pass a string to replace the note, such as “Back in May”.
  - `goneText?: string`: Overrides the default text for an unavailable option.
  - `other?: boolean`: Marks the final tile as a fallback choice, such as “Another address”. Spans the full group width when alone on its row.
  - `className?: string`: Adds CSS classes to the root element.
  - `value: Value`, from Base UI: The unique identifying value of the radio in a group.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.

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
