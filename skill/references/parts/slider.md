# slider

A rough amount or a range on a scale.

Not for: an exact number (`number-field`).

```sh
npx @fang2hou/mochi@latest add slider
```

Files: `slider.tsx`, `slider.css`. Comes with: `part`, `use-form-value`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Slider](https://base-ui.com/react/components/slider).

## Components

- `Slider`: plus the props of Base UI [`Slider.Root`](https://base-ui.com/react/components/slider#root)
  - `label?: ReactNode`: The name over the slider. Without it give an `aria-label` or put the slider in a `Field`.
  - `showValue?: boolean | ((formatted: readonly string[], values: readonly number[]) => ReactNode)`: Shows the value at the end of the line with the label, as `format` writes it or as this function does.
  - `thumbLabels?: readonly string[]`: The names of the thumbs of a range, in their order, for a screen reader.
  - `className?: string`: Adds classes to its outermost element.
  - `value?: number | readonly number[]`, from Base UI: The value of the slider.
  - `defaultValue?: number | readonly number[]`, from Base UI: The uncontrolled value of the slider when it's initially rendered.
  - `onValueChange?: (value: number | readonly number[], eventDetails: Slider.Root.ChangeEventDetails) => void`, from Base UI: Callback function that is fired when the slider's value changed.
  - `min?: number`, from Base UI: The minimum allowed value of the slider.
  - `max?: number`, from Base UI: The maximum allowed value of the slider.
  - `step?: number`, from Base UI: The granularity with which the slider can step through values.
  - `disabled?: boolean`, from Base UI: Whether the slider should ignore user interaction.

## Sample

```tsx
import { Slider } from "./slider";

<Slider aria-label="Volume" defaultValue={60} style={{ width: 360 }} />;
```
