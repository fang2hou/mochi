# toggle

Button that stays pressed, like a filter or a pin. Use `ToggleGroup` to combine several with single or multiple selection.

Not for: a setting in a form (`switch`), or choosing exactly one of a few options (`segmented-control`).

```sh
npx @fang2hou/mochi@latest add toggle
```

Files: `toggle.tsx`, `toggle.css`. Comes with: `control-count`, `part`, `press`, `toggle-icon`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Toggle`: plus the props of Base UI [`Toggle`](https://base-ui.com/react/components/toggle#api-reference)
  - `label?: string`: The accessible name for an icon-only toggle, which also renders the button as a square.
  - `tone?: ToggleTone`: Visual style: `outline` adds a border, `quiet` adds a subtle background, and `plain` shows neither until hovered or pressed.
  - `size?: ToggleSize`: Use `regular` in most places, `small` or `compact` in toolbars, and `tiny` inside another control.
  - `leading?: ReactNode`: Content placed before the input text, such as an icon.
  - `pressedIcon?: ReactNode`: An alternate filled icon displayed while pressed.
  - `count?: number`: A numeric counter beside the icon or label, such as a like count.
  - `className?: string`: Adds CSS classes to the root element.
  - `pressed?: boolean`, from Base UI: Whether the toggle button is currently pressed.
  - `defaultPressed?: boolean`, from Base UI: Whether the toggle button is currently pressed.
  - `onPressedChange?: (pressed: boolean, eventDetails: Toggle.ChangeEventDetails) => void`, from Base UI: Callback fired when the pressed state is changed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ToggleGroup`: plus the props of Base UI [`ToggleGroup`](https://base-ui.com/react/components/toggle-group#api-reference)
  - `label: string`: The accessible name describing the toggle group.
  - `joined?: boolean`: Places the toggles inside a shared background container, like an editor toolbar. By default, items stay separate and wrap.
  - `className?: string`: Adds CSS classes to the root element.
  - `value?: readonly Value[]`, from Base UI: The pressed state of the toggle group represented by an array of the values of all pressed toggle buttons.
  - `defaultValue?: readonly Value[]`, from Base UI: The pressed state of the toggle group represented by an array of the values of all pressed toggle buttons.
  - `onValueChange?: (groupValue: Value[], eventDetails: ToggleGroup.ChangeEventDetails) => void`, from Base UI: Callback fired when the pressed states of the toggle group changes.
  - `multiple?: boolean`, from Base UI: When `false` only one item in the group can be pressed.
  - `disabled?: boolean`, from Base UI: Whether the toggle group should ignore user interaction.

## Types

- `ToggleTone`: `"outline" | "quiet" | "plain"`
- `ToggleSize`: `"regular" | "small" | "compact" | "tiny"`

## Sample

```tsx
import { Toggle } from "./toggle";

<Toggle>Unread only</Toggle>;
```
