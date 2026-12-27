# chat-flow

Works out how the view of `chat-thread` moves: one even speed that follows how fast text comes.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/chat-flow
```

Files: `chat-flow.ts`.

Also exports: `calmPace`, `flowAt`, `flowOn( flow: Flow, goal: number, wanted: number, passed: number, ): Flow`, `grownBy( before: Growth | undefined, amount: number, now: number, ): Growth | undefined`, `paceFor( growth: Growth | undefined, { speed, pace }: Flow, way: number, now: number, ): number`.
