# run-state

Whether agent steps are running, done, or failed.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/run-state
```

Files: `run-state.ts`. Comes with: `locale`.

Also exports: `runStateOf(states: readonly AgentStepState[]): RunState`, `doneOfText`, `underWayText`, `finishedText`.
