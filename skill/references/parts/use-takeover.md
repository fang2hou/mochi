# use-takeover

Focus management for a mode that replaces the current view: claims focus, closes on Escape, and restores focus.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz use-takeover
```

Files: `use-takeover.ts`.

Also exports: `useTakeover( root: RefObject<HTMLElement | null>, onLeave: () => void, ): void`.
