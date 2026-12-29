# soft-ground

Precomputes list highlight motion: the subtle active-row background, the hover background it overlaps, and the row at a given Y offset.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz soft-ground
```

Files: `soft-ground.ts`.

Also exports: `rowAt(rows: readonly Span[], y: number): number | undefined`, `forceOf`, `heightOf`, `middleOf`, `rowsBetween`, `resting`, `groundCourse( from: GroundState, goal: GroundGoal, ): GroundCourse`, `stateAt({ states }: GroundCourse, ms: number)`, `nearStart(from: Span, goal: Span): MovingSpan | undefined`, `arrivalMs({ states, ms }: GroundCourse, goal: Span): number`, `coverOf`, `widthOf( { current, force }: GroundState, height: number, width: number, ): number`, `leanOf`, `uncovered( { current, hover }: GroundState, goal: Span | undefined, most: number, ): Uncovered`, `groundShape( span: Span, to: Span, { radius, across, width }: GroundSize, lean = 0, )`.
