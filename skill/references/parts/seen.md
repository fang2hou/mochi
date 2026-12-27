# seen

Runs something only while an element (`whileSeen`) or the tab (`whilePageSeen`) can be seen.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/seen
```

Files: `seen.ts`.

Also exports: `whileSeen(element: Element, start: () => () => void)`, `whilePageSeen(start: () => () => void)`.
