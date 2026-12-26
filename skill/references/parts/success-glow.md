# success-glow

One soft light from the edge of a control of your own, once its check is drawn: call `successGlow(control, { after })` in the handler of the press. `--glow-color`, `--glow-spread` and `--glow-duration` set it.

Not for: `feedback`, `checkbox` and `toast`, which do it already; a value that changed by itself, a first render, an error, decoration.

```sh
npx shadcn@latest add fang2hou/mochi/success-glow
```

Files: `success-glow.ts`, `success-glow.css`. Comes with: `glow-bounds`.

Also exports: `successGlow( control: HTMLElement, { after = 0, holds = "*" }: SuccessGlowOptions = {}, ): void`.
