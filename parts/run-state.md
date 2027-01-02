# run-state

Whether agent steps are running, done, or failed.

```sh
npx @fang2hou/mochi@latest add run-state
```

Files: `run-state.ts`. Comes with: `locale`.

Also exports: `runStateOf(states: readonly AgentStepState[]): RunState`, `doneOfText`, `underWayText`, `finishedText`.
