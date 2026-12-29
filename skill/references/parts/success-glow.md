# success-glow

Subtle edge glow on a custom control after its checkmark draws: call `successGlow(control, { after })` in the press handler. Configured with `--glow-color`, `--glow-spread`, and `--glow-duration`.

Not for: `feedback`, `checkbox`, and `toast`, which include it; background value changes, initial render, errors, or decoration.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz success-glow
```

Files: `success-glow.ts`, `success-glow.css`. Comes with: `glow-bounds`.

Also exports: `successGlow( control: HTMLElement, { after = 0, holds = "*" }: SuccessGlowOptions = {}, ): void`.
