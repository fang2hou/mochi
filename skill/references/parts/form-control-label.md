# form-control-label

Label, description, and card wrapper for a checkbox, radio, or switch.

```sh
npx @fang2hou/mochi@latest add form-control-label
```

Files: `form-control-label.tsx`, `form-control-label.css`. Comes with: `part`, `press`, `whole-numbers`.

## Components

- `FormControlLabel`
  - `control: ReactNode`: The `Checkbox`, `Radio` or `Switch` the text belongs to.
  - `children: ReactNode`: The text beside the control, which a press on it works too.
  - `description?: ReactNode`: A second, quieter line below the text.
  - `card?: boolean`: Draws a frame around it that shows what is chosen, for a few weighty options.
  - `controlAtEnd?: boolean`: Puts the control behind the text, at the end of the line.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
