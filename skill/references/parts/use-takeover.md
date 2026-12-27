# use-takeover

Focus management for a mode that replaces the current view: claims focus, closes on Escape, and restores focus.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/use-takeover
```

Files: `use-takeover.ts`.

Also exports: `useTakeover( root: RefObject<HTMLElement | null>, onLeave: () => void, ): void`.
