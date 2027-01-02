# toggle

Button that stays pressed, like a filter or a pin. Use `ToggleGroup` to combine several with single or multiple selection.

Not for: a setting in a form (`switch`), or choosing exactly one of a few options (`segmented-control`).

```sh
npx @fang2hou/mochi@latest add toggle
```

Files: `toggle.tsx`, `toggle.css`. Comes with: `control-count`, `part`, `press`, `toggle-icon`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Toggle`: `label?: string`, `tone?: ToggleTone`, `size?: ToggleSize`, `leading?: ReactNode`, `pressedIcon?: ReactNode`, `count?: number`, `className?: string`; plus the props of Base UI [`Toggle`](https://base-ui.com/react/components/toggle#api-reference)
  - `label`: A square button with an icon needs its name here.
  - `pressedIcon`: The filled form of the icon in `leading`, or of the only one, for as long as it is on.
  - `pressed?: boolean`, from Base UI: Whether the toggle button is currently pressed.
  - `defaultPressed?: boolean`, from Base UI: Whether the toggle button is currently pressed.
  - `onPressedChange?: (pressed: boolean, eventDetails: Toggle.ChangeEventDetails) => void`, from Base UI: Callback fired when the pressed state is changed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ToggleGroup`: `label: string`, `joined?: boolean`, `className?: string`; plus the props of Base UI [`ToggleGroup`](https://base-ui.com/react/components/toggle-group#api-reference)
  - `joined`: On one shared ground, as in the toolbar of an editor; otherwise the toggles stand apart and wrap.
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
