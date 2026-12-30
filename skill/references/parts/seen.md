# seen

Runs something only while an element (`whileSeen`) or the tab (`whilePageSeen`) can be seen.

```sh
npx @fang2hou/mochi@latest add seen
```

Files: `seen.ts`.

Also exports: `whileSeen(element: Element, start: () => () => void)`, `whilePageSeen(start: () => () => void)`.
