# form-control-label

Label, description, and card wrapper for a checkbox, radio, or switch.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz form-control-label
```

Files: `form-control-label.tsx`, `form-control-label.css`. Comes with: `part`, `press`, `whole-numbers`.

## Components

- `FormControlLabel`: `control: ReactNode`, `children: ReactNode`, `description?: ReactNode`, `card?: boolean`, `controlAtEnd?: boolean`, `className?: string`, `style?: CSSProperties`
  - `control`: The check box, the radio or the switch.
  - `card`: A frame around it that shows what is chosen, for a few weighty options.
  - `controlAtEnd`: Puts the control behind the text, at the end of the line.
