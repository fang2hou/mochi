# run-state

Whether agent steps are running, done, or failed.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz run-state
```

Files: `run-state.ts`. Comes with: `locale`.

Also exports: `runStateOf(states: readonly AgentStepState[]): RunState`, `doneOfText`, `underWayText`, `finishedText`.
