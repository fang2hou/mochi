# form-control-label

Label, description, and card wrapper for a checkbox, radio, or switch.

```sh
npx @fang2hou/mochi@latest add form-control-label
```

Files: `form-control-label.tsx`, `form-control-label.css`. Comes with: `part`, `press`, `whole-numbers`.

## Components

- `FormControlLabel`
  - `control: ReactNode`: The `Checkbox`, `Radio`, or `Switch` associated with this label.
  - `children: ReactNode`: The label text next to the control; clicking it also toggles the control.
  - `description?: ReactNode`: Secondary helper text shown on a muted line below the label.
  - `card?: boolean`: Wraps the item in a bordered card that highlights when selected. Use it for a small set of prominent choices.
  - `controlAtEnd?: boolean`: Places the control after the text at the end of the row.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
