# radio-group

Single selection from 2 to 5 visible options. Use `Radio` when each option needs a sentence, and `RadioTile` for compact choices—sizes, colors (`swatch`), times, amounts—or for two to three proposals: `note` adds a secondary line, `differences` shows how an option differs from the current selection, `reason` gives an agent's rationale, `recommended` marks a suggested option, `gone` keeps a sold-out option in place, and `other` marks the last tile as the way out of the list, such as another address.

Not for: single-word options (`segmented-control`).

```sh
npx @fang2hou/mochi@latest add radio-group
```

Files: `radio-group.tsx`, `radio-group.css`. Comes with: `agent-icons`, `badge`, `icon`, `part`, `press`, `ui-text`, `use-form-value`, `whole-numbers`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Radio Group](https://base-ui.com/react/components/radio-group).

## Components

- `RadioGroup`: `className?: string`; plus the props of Base UI [`RadioGroup`](https://base-ui.com/react/components/radio-group#api-reference)
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio button that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: RadioGroup.ChangeEventDetails) => void`, from Base UI: Callback fired when the value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `Radio`: `label?: string`, `className?: string`; plus the props of Base UI [`Radio.Root`](https://base-ui.com/react/components/radio-group#root)
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel`.
  - `value: Value`, from Base UI: The unique identifying value of the radio in a group.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `RadioTile`: `children: ReactNode`, `swatch?: string`, `note?: ReactNode`, `differences?: readonly ReactNode[]`, `reason?: ReactNode`, `recommended?: boolean | string`, `gone?: boolean | string`, `goneText?: string`, `other?: boolean`, `className?: string`; plus the props of Base UI [`Radio.Root`](https://base-ui.com/react/components/radio-group#root)
  - `children`: Its name, in a word or two: a size, a colour, a time.
  - `swatch`: What it looks like, as a CSS background: a colour, a gradient or a picture. The name beside it says it in words.
  - `differences`: How it differs from the chosen one, such as "+30 min" and "+$12". Work it out anew with every choice; from three tiles on they change in view, so each is a `TextMorph`.
  - `reason`: What an agent says for it, in a few words.
  - `recommended`: At most one in a group. A text says so in words of its own: "Best price".
  - `gone`: It cannot be had any more. A text says so in place of the note: "Back in May".
  - `other`: The way out of the list, such as "Another address", and the last tile. Alone in its row it is as wide as the group.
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
