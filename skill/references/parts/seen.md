# seen

Runs something only while an element (`whileSeen`) or the tab (`whilePageSeen`) can be seen.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz seen
```

Files: `seen.ts`.

Also exports: `whileSeen(element: Element, start: () => () => void)`, `whilePageSeen(start: () => () => void)`.
