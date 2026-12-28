# press

Classes and scale for press feedback on a custom control (`pressClass`, `pressScale`), or on a label and its control together (`pressWholeClass`).

Not for: `button`, `toggle`, `menu`, `list`, and other components that include it.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/press
```

Files: `press.ts`.

Also exports: `pressScale`, `pressClass`, `pressWholeClass`, `pressApartClass`, `pressCoverClass`, `pressBodyClass`, `hold(controls: readonly Holdable[])`, `strayRepeats()`, `watchPresses(page: Document): void`.
